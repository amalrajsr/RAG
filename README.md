# 🤖 Nano-Bots RAG System

A **Retrieval-Augmented Generation (RAG)** system built with LangChain that allows you to ask questions about nano-bots research documents. The system uses AI to understand your questions and provide accurate answers based on the provided PDF documents.

## 🌟 Features

- **📚 Document Processing**: Automatically loads and processes multiple PDF documents about nano-bots
- **🧠 AI-Powered Q&A**: Uses Cohere's advanced language models to answer questions intelligently
- **💾 Chat Memory**: Persistent conversation history stored in MongoDB
- **🔍 Smart Retrieval**: Vector-based document search for accurate context retrieval
- **💬 Interactive Terminal**: User-friendly command-line interface for asking questions

## 🛠️ Technology Stack

- **[LangChain](https://langchain.com)**: Framework for building AI applications
- **[Cohere AI](https://cohere.ai)**: Large Language Model for embeddings and chat
- **[MongoDB](https://mongodb.com)**: Database for storing chat history
- **[Node.js](https://nodejs.org)**: JavaScript runtime environment
- **PDF Processing**: Automatic extraction and chunking of PDF content

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (version 14 or higher)
- **MongoDB Atlas** account or local MongoDB instance
- **Cohere AI** API key ([Get one here](https://dashboard.cohere.ai/api-keys))

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repository-url>
cd Lanchain

# Install dependencies
npm install
```

### 2. Environment Setup

Create a `.env` file in the root directory with your credentials:

```bash
# Copy the sample environment file
cp .env.sample .env

# Add your credentials to .env
COHERE_API_KEY=your_cohere_api_key_here
MONGO_URI=your_mongodb_connection_string_here
```

### 3. Run the Application

```bash
npm run dev
```

## 💡 How to Use

1. **Start the application** using `npm run dev`
2. **Enter your name** when prompted (this creates a unique chat session)
3. **Ask questions** about nano-bots based on the loaded PDF documents
4. **Type 'exit'** to quit the application

### Example Questions

Try asking questions like:
- "What are nano-bots?"
- "How do nano-bots work?"
- "What are the applications of nano-bots in medicine?"
- "What are the risks associated with nano-bots?"

## � Using Your Own PDF Documents

This RAG system is **completely customizable** and can work with **any PDF documents** of your choice. You don't need to stick with nano-bots - you can create a chatbot for any topic!

### 🔄 How to Replace PDFs

1. **Remove existing PDFs**: Delete or move the current nano-bots PDF files from the root directory
2. **Add your PDFs**: Place your own PDF documents in the root directory
3. **Update the file list**: Edit the `utils.js` file to reference your new PDF files:

```javascript
// In utils.js, update the loadDocuments function:
export const loadDocuments = async () => {
  const loader = new MultiFileLoader(
    [
      "./your-document-1.pdf",
      "./your-document-2.pdf", 
      "./your-document-3.pdf",
      // Add more PDF files as needed
    ],
    {
      ".pdf": (path) => new PDFLoader(path),
    }
  );
  const docs = await loader.load();
  return docs;
};
```

### 💡 Pro Tips

- **File Naming**: Use clear, descriptive names for your PDF files
- **File Size**: Larger documents work fine but may take longer to process
- **Multiple Files**: You can use 1-20+ PDF files - the system handles them all
- **Content Quality**: Better formatted PDFs give better results
- **Topic Focus**: Keep PDFs related to similar topics for best Q&A results

**Example for a Medical RAG System:**
```javascript
// For medical documents
[
  "./medical-research-2024.pdf",
  "./treatment-guidelines.pdf", 
  "./drug-interactions.pdf",
  "./clinical-trials.pdf"
]
```

## �📁 Project Structure

```
Lanchain/
├── 📄 README.md              # Project documentation
├── 📦 package.json           # Node.js dependencies and scripts
├── ⚙️  config.js             # Cohere AI configuration
├── 🤖 rag.js                 # Main RAG system implementation
├── 🛠️  utils.js              # Utility functions
├── 🔐 .env                   # Environment variables (create this)
├── 📝 .env.sample            # Environment template
└── 📚 PDF Documents/
    ├── nano-bots.pdf
    ├── nano-bots-1.pdf
    ├── nano-bots-2.pdf
    └── nano-bots-3.pdf
```

## 🔧 Key Components

### RAG Pipeline (`rag.js`)
- **Document Loading**: Processes PDF files using LangChain loaders
- **Text Splitting**: Chunks documents for optimal retrieval
- **Vector Store**: Creates embeddings for semantic search
- **Retrieval Chain**: Finds relevant document sections
- **Answer Generation**: Uses Cohere AI to generate responses

### Utilities (`utils.js`)
- **Document Processing**: PDF loading and text splitting functions
- **Database Connection**: MongoDB setup and chat history management
- **Terminal Interface**: Interactive command-line experience
- **Memory Management**: Conversation context preservation

### Configuration (`config.js`)
- **Cohere AI Setup**: Language model and embedding configuration
- **API Key Management**: Secure credential handling

## 🎯 How It Works

1. **Document Ingestion**: PDF documents are loaded and split into manageable chunks
2. **Embedding Generation**: Text chunks are converted to vector embeddings using Cohere
3. **Question Processing**: User questions are embedded and matched against document vectors
4. **Context Retrieval**: Most relevant document sections are retrieved
5. **Answer Generation**: Cohere AI generates comprehensive answers using retrieved context
6. **Memory Storage**: Conversation history is saved to MongoDB for context continuity

## 🔒 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `COHERE_API_KEY` | Your Cohere AI API key for embeddings and chat | ✅ Yes |
| `MONGO_URI` | MongoDB connection string for chat history | ✅ Yes |

## 🐛 Troubleshooting

### Common Issues

**"Cannot connect to MongoDB"**
- Verify your `MONGO_URI` is correct
- Check if your MongoDB cluster allows connections from your IP
- Ensure your MongoDB user has proper permissions

**"Cohere API Error"**
- Verify your `COHERE_API_KEY` is valid
- Check if you have sufficient API credits
- Ensure the API key has proper permissions

**"PDF files not found"**
- Ensure all PDF files are in the root directory
- Check file names match exactly: `nano-bots.pdf`, `nano-bots-1.pdf`, etc.

