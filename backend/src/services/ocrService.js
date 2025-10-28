const pdf = require('pdf-parse');
const Tesseract = require('tesseract.js');
const fs = require('fs');

class OCRService {
  async extractTextFromPDF(filePath) {
    try {
      // Try to extract text directly from PDF
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdf(dataBuffer);
      
      if (data.text && data.text.trim().length > 0) {
        return {
          text: data.text,
          pages: data.numpages,
          isSearchable: true,
        };
      }
      
      // If no text, perform OCR
      return await this.performOCR(filePath);
    } catch (error) {
      console.error('Error extracting text from PDF:', error);
      throw error;
    }
  }

  async performOCR(filePath) {
    // This is a simplified OCR implementation
    // In production, you'd use a more robust solution
    const { data } = await Tesseract.recognize(filePath, 'eng', {
      logger: m => console.log(m),
    });
    
    return {
      text: data.text,
      isSearchable: false,
      confidence: data.confidence,
    };
  }

  extractTables(data) {
    // Simple table extraction logic
    // In production, use libraries like camelot-py or tabula
    const tables = [];
    const lines = data.text.split('\n');
    
    // Basic table detection (look for rows with multiple words/tabs)
    const potentialTables = [];
    for (let i = 0; i < lines.length; i++) {
      const cells = lines[i].split(/\s{2,}|\t/);
      if (cells.length > 2) {
        // Potential table row
        const table = { pageNumber: 1, tableData: cells };
        potentialTables.push(table);
      }
    }
    
    return potentialTables.length > 0 ? potentialTables : [];
  }
}

module.exports = new OCRService();

