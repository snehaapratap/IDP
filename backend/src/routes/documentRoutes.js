const express = require('express');
const router = express.Router();
const { 
  uploadDocument, 
  getDocuments, 
  getDocument, 
  deleteDocument 
} = require('../controllers/documentController');
const { authMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/upload', authMiddleware, upload.single('file'), uploadDocument);
router.get('/', authMiddleware, getDocuments);
router.get('/:id', authMiddleware, getDocument);
router.delete('/:id', authMiddleware, deleteDocument);

module.exports = router;

