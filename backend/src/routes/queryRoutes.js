const express = require('express');
const router = express.Router();
const { queryDocument, generateSummary } = require('../controllers/queryController');
const { authMiddleware } = require('../middleware/auth');

router.post('/ask', authMiddleware, queryDocument);
router.post('/summarize', authMiddleware, generateSummary);

module.exports = router;

