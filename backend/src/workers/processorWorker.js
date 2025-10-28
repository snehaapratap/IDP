const { Worker } = require('bullmq');
const { connection, documentQueue } = require('../config/redis');
const Document = require('../models/Document');
const ocrService = require('../services/ocrService');
const nlpService = require('../services/nlpService');
const fs = require('fs');

const worker = new Worker('document-processing', async (job) => {
  const { documentId, filePath } = job.data;
  
  console.log(`Processing document: ${documentId}`);
  
  try {
    const document = await Document.findById(documentId);
    
    if (!document) {
      throw new Error('Document not found');
    }

    // Update status to processing
    document.status = 'processing';
    await document.save();

    // Step 1: Extract text from PDF
    console.log('Extracting text from PDF...');
    const extractionResult = await ocrService.extractTextFromPDF(filePath);
    
    // Step 2: Extract tables (if any)
    const tables = ocrService.extractTables(extractionResult);
    
    // Step 3: Process with NLP
    console.log('Performing NLP processing...');
    const entities = nlpService.extractEntities(extractionResult.text);
    const keywords = nlpService.extractKeywords(extractionResult.text);
    
    // Step 4: Generate embeddings
    const textChunks = extractionResult.text.split(/\n\n+/);
    const embeddings = textChunks.map((chunk, index) => ({
      pageNumber: index + 1,
      vector: nlpService.generateEmbedding(chunk),
    }));

    // Step 5: Update document with results
    document.status = 'completed';
    document.pages = [{
      pageNumber: 1,
      extractedText: extractionResult.text,
      layout: {},
    }];
    document.tables = tables;
    document.entities = entities;
    document.keywords = keywords;
    document.embeddings = embeddings;
    document.metadata = {
      totalPages: extractionResult.pages || 1,
      language: 'en',
      processingTime: Date.now() - document.createdAt,
    };
    document.updatedAt = new Date();
    
    await document.save();
    
    console.log(`Document processing completed: ${documentId}`);
    
    return { success: true, documentId };
  } catch (error) {
    console.error(`Error processing document ${documentId}:`, error);
    
    // Update document status to failed
    const document = await Document.findById(documentId);
    if (document) {
      document.status = 'failed';
      await document.save();
    }
    
    throw error;
  }
}, {
  connection,
});

worker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on('failed', (job, error) => {
  console.error(`Job ${job.id} failed with error:`, error.message);
});

console.log('Document processor worker started');

