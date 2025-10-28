const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  filename: {
    type: String,
    required: true,
  },
  originalFilename: {
    type: String,
    required: true,
  },
  filePath: {
    type: String,
    required: true,
  },
  fileSize: {
    type: Number,
    required: true,
  },
  mimeType: {
    type: String,
    default: 'application/pdf',
  },
  status: {
    type: String,
    enum: ['uploaded', 'processing', 'completed', 'failed'],
    default: 'uploaded',
  },
  pages: [{
    pageNumber: Number,
    extractedText: String,
    layout: mongoose.Schema.Types.Mixed,
  }],
  tables: [{
    pageNumber: Number,
    tableData: mongoose.Schema.Types.Mixed,
    csv: String,
  }],
  entities: [{
    text: String,
    label: String,
    start: Number,
    end: Number,
  }],
  summary: String,
  keywords: [String],
  metadata: {
    totalPages: Number,
    language: String,
    processingTime: Number,
  },
  embeddings: [{
    pageNumber: Number,
    vector: [Number],
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Document', documentSchema);

