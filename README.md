# Intelligent Document Processing System

A production-ready MERN stack application with AI-powered document analysis, featuring OCR, NLP, and GPT-3.5 integration for intelligent document understanding and contextual Q&A.

## 🌟 Features

- **Document Upload & Processing**: Drag-and-drop PDF upload with OCR text extraction
- **Intelligent Q&A**: ChatGPT-powered contextual question answering about documents
- **NLP Analysis**: Automatic entity recognition, keyword extraction, and document summarization
- **Modern UI**: React-based dashboard with real-time status updates
- **Scalable Architecture**: Microservices with background job processing using Redis + BullMQ
- **Secure Authentication**: JWT-based auth with bcrypt password hashing
- **Production Ready**: Docker containerization with comprehensive error handling

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- OpenAI API Key ([Get one here](https://platform.openai.com/api-keys))

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd hello

# Configure environment variables
cd deployment/docker
echo "OPENAI_API_KEY=your-api-key-here" > .env
echo "JWT_SECRET=$(openssl rand -hex 32)" >> .env

# Start all services
docker-compose up -d

# Access the application
open http://localhost:3000
```

### First Time Usage

1. Register a new account at http://localhost:3000
2. Upload a PDF document
3. Wait for processing (1-3 minutes)
4. View extracted text, keywords, and entities
5. Ask questions about your document using the chat interface

## 🏗️ Technology Stack

### Frontend
- **React 18** with Redux Toolkit for state management
- **Tailwind CSS** for modern, responsive UI
- **React Router** for navigation
- **Vite** for fast development and builds

### Backend
- **Node.js + Express.js** RESTful API
- **MongoDB** for document storage and metadata
- **Redis + BullMQ** for asynchronous job processing
- **JWT** for secure authentication

### AI/ML Integration
- **Tesseract.js** for OCR text extraction
- **OpenAI GPT-3.5** for intelligent question answering
- **Custom NLP** for entity and keyword extraction
- **Vector embeddings** for semantic search capabilities

### DevOps
- **Docker** containerization
- **Docker Compose** for multi-container orchestration
- **Nginx** for production-ready frontend serving

## 📁 Project Structure

```
hello/
├── backend/               # Node.js + Express API
│   ├── src/
│   │   ├── models/       # MongoDB schemas
│   │   ├── controllers/  # API request handlers
│   │   ├── routes/       # API endpoints
│   │   ├── services/     # OCR & NLP processing
│   │   ├── workers/      # Background job processor
│   │   ├── middleware/   # Auth & validation
│   │   └── config/      # Database & Redis setup
│   ├── tests/           # Test suite
│   └── Dockerfile
│
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── store/       # Redux store
│   │   └── services/    # API integration
│   └── Dockerfile
│
└── deployment/
    └── docker/
        ├── docker-compose.yml  # Service orchestration
        └── .env                # Environment variables
```

## 🎯 Key Features Explained

### Document Processing Pipeline

1. **Upload**: User uploads PDF → Stored in filesystem
2. **OCR**: Extract text using Tesseract.js with layout preservation
3. **NLP Processing**: Extract entities, keywords, and generate summaries
4. **Queue Processing**: Background workers process documents asynchronously
5. **Storage**: Metadata and extracted content stored in MongoDB
6. **Chat Ready**: Documents available for intelligent Q&A

### Intelligent Chat System

- **Context-Aware**: Uses document content to provide precise answers
- **GPT-3.5 Integration**: Leverages OpenAI's language model for natural responses
- **Real-time**: Interactive chat interface with immediate feedback
- **Smart**: Understands document context and provides relevant information

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile

### Documents
- `POST /api/documents/upload` - Upload PDF file
- `GET /api/documents` - List user's documents
- `GET /api/documents/:id` - Get document details
- `DELETE /api/documents/:id` - Delete document

### Query
- `POST /api/query/ask` - Ask question about document
- `POST /api/query/summarize` - Generate document summary

## 🧪 Running Tests

```bash
cd backend
npm test
```

## 📊 Data Models

### User Collection
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String ('user' | 'admin'),
  documents: [ObjectId]
}
```

### Document Collection
```javascript
{
  userId: ObjectId,
  filename: String,
  originalFilename: String,
  filePath: String,
  status: String ('uploaded' | 'processing' | 'completed' | 'failed'),
  pages: [{ pageNumber, extractedText, layout }],
  tables: [{ tableData, csv }],
  entities: [{ text, label, start, end }],
  keywords: [String],
  summary: String,
  embeddings: [{ vector }],
  metadata: { totalPages, language, processingTime }
}
```

## 🔐 Security Features

- **JWT Authentication** with secure token management
- **Password Hashing** using bcrypt with salt rounds
- **File Upload Validation** (PDF only, size limits)
- **Rate Limiting** to prevent abuse
- **Helmet.js** for security headers
- **CORS** configuration for controlled access

## 🚦 Development

### Running Locally (Without Docker)

```bash
# Backend
cd backend
npm install
npm start

# In another terminal - Worker
cd backend
npm run worker

# Frontend
cd frontend
npm install
npm run dev
```

### Environment Variables

Create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/idp
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your-secret-key
OPENAI_API_KEY=your-openai-api-key
NODE_ENV=development
```

## 🎨 UI Screenshots

- **Dashboard**: Overview of uploaded documents with status indicators
- **Upload**: Drag-and-drop interface with file validation
- **Document Viewer**: Multi-tab interface showing text, keywords, entities, and summary
- **Chat Interface**: Real-time Q&A powered by GPT-3.5
- **Reports**: Analytics and processing statistics

## 🎓 Technical Highlights

### Scalability
- **Horizontal Scaling**: Multiple worker instances possible
- **Stateless API**: Load balancer ready
- **Job Queue**: Redis-backed for efficient processing
- **Microservices**: Clear separation of concerns

### Performance
- **Async Processing**: Non-blocking document analysis
- **Efficient OCR**: Optimized for large documents
- **Caching**: Redis for frequent queries
- **Database Indexing**: Optimized MongoDB queries

### Code Quality
- **Error Handling**: Comprehensive try-catch blocks
- **Input Validation**: Request validation and sanitization
- **Logging**: Detailed console logging for debugging
- **Best Practices**: RESTful design, clean code structure

## 📈 Future Enhancements

- [ ] Multi-language OCR support
- [ ] Advanced table extraction with Camelot/Tabula
- [ ] Vector database integration (Pinecone/Milvus)
- [ ] Real-time notifications
- [ ] Document export (PDF/Word)
- [ ] Voice query support
- [ ] Multi-user collaboration
- [ ] OAuth2 integration
- [ ] Advanced analytics dashboard

## 🤝 Contributing

This is a learning project demonstrating:
- Full-stack development skills
- ML/AI integration
- Modern architecture patterns
- Production deployment practices

## 📝 License

MIT License - Feel free to use this project for learning purposes.

## 👨‍💻 Author

Built as a demonstration of capabilities in:
- MERN Stack development
- AI/ML integration
- System architecture
- DevOps practices
- Modern web technologies

---

**Note**: Requires OpenAI API key for full functionality. Some features use placeholder implementations for demonstration purposes.
