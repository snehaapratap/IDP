const { Queue } = require('bullmq');
const Redis = require('ioredis');

const connection = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: null,
});

// Create queues for different processing types
const documentQueue = new Queue('document-processing', { connection });
const nlpQueue = new Queue('nlp-processing', { connection });

module.exports = {
  connection,
  documentQueue,
  nlpQueue,
};
