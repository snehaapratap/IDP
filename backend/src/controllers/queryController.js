const Document = require('../models/Document');
const { nlpQueue } = require('../config/redis');
const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

exports.queryDocument = async (req, res) => {
  try {
    const { documentId, question } = req.body;

    console.log('Query request:', { documentId, question });
    console.log('OpenAI API Key:', process.env.OPENAI_API_KEY ? 'SET' : 'NOT SET');

    const document = await Document.findById(documentId);
    
    if (!document) {
      console.error('Document not found:', documentId);
      return res.status(404).json({ message: 'Document not found' });
    }

    if (document.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (document.status !== 'completed') {
      return res.status(400).json({ message: 'Document still processing' });
    }

    // Extract relevant context from document
    if (!document.pages || document.pages.length === 0) {
      console.error('No pages found in document:', documentId);
      return res.status(400).json({ message: 'Document has no extractable content' });
    }

    const context = document.pages
      .map(page => page.extractedText || '')
      .join('\n\n')
      .substring(0, 8000); // Limit context size

    console.log('Context length:', context.length);
    console.log('Sending request to OpenAI...');

    // Query ChatGPT with context
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that answers questions based on the provided document context. Be precise and cite relevant parts if possible.',
        },
        {
          role: 'user',
          content: `Context from document:\n\n${context}\n\nQuestion: ${question}`,
        },
      ],
      max_tokens: 500,
    });

    const answer = completion.choices[0].message.content;

    res.json({
      answer,
      question,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('OpenAI API error:', error);
    console.error('Error details:', error.message);
    console.error('Error stack:', error.stack);
    res.status(500).json({ 
      message: 'Error generating answer', 
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

exports.generateSummary = async (req, res) => {
  try {
    const { documentId } = req.body;

    const document = await Document.findById(documentId);
    
    if (!document) {
      return res.status(404).json({ message: 'Document not found' });
    }

    if (document.status !== 'completed') {
      return res.status(400).json({ message: 'Document still processing' });
    }

    // Generate summary using OpenAI
    const content = document.pages
      .map(page => page.extractedText)
      .join('\n\n')
      .substring(0, 4000);

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'Generate a concise summary of the key points from the following content.',
        },
        {
          role: 'user',
          content: content,
        },
      ],
      max_tokens: 300,
    });

    const summary = completion.choices[0].message.content;

    // Update document with summary
    document.summary = summary;
    await document.save();

    res.json({
      summary,
      success: true,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating summary', error: error.message });
  }
};

