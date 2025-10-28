// Simplified NLP service for entity extraction and keyword extraction
// In production, use spaCy or Hugging Face models

class NLPService {
  extractEntities(text) {
    // Placeholder for entity extraction
    const entities = [];
    const words = text.split(/\s+/);
    
    // Simple email detection
    const emailRegex = /[\w\.-]+@[\w\.-]+\.\w+/g;
    const emails = text.match(emailRegex);
    if (emails) {
      emails.forEach(email => {
        entities.push({
          text: email,
          label: 'EMAIL',
          start: text.indexOf(email),
          end: text.indexOf(email) + email.length,
        });
      });
    }
    
    // Simple date detection
    const dateRegex = /\d{1,2}\/\d{1,2}\/\d{2,4}/g;
    const dates = text.match(dateRegex);
    if (dates) {
      dates.forEach(date => {
        entities.push({
          text: date,
          label: 'DATE',
          start: text.indexOf(date),
          end: text.indexOf(date) + date.length,
        });
      });
    }
    
    return entities;
  }

  extractKeywords(text, maxKeywords = 10) {
    // Remove common stop words
    const stopWords = new Set([
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
      'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
      'should', 'could', 'may', 'might', 'can', 'this', 'that', 'these',
      'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him',
      'her', 'us', 'them'
    ]);
    
    // Tokenize and count word frequencies
    const words = text
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter(word => word.length > 3 && !stopWords.has(word));
    
    const wordFreq = {};
    words.forEach(word => {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });
    
    // Sort by frequency and return top keywords
    return Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, maxKeywords)
      .map(entry => entry[0]);
  }

  generateEmbedding(text) {
    // Placeholder for embedding generation
    // In production, use Hugging Face transformers or OpenAI embeddings
    // For now, return a simple vector based on text length and first characters
    const vector = new Array(384).fill(0);
    const normalized = text.toLowerCase().substring(0, 100);
    
    for (let i = 0; i < normalized.length; i++) {
      vector[i % 384] += normalized.charCodeAt(i);
    }
    
    // Normalize
    const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
    return vector.map(val => val / magnitude);
  }
}

module.exports = new NLPService();

