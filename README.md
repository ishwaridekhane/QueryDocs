# QueryDocs - Intelligent Document Search & Q&A Platform

## Technology Stack
- Angular
- Java Spring Boot
- PostgreSQL
- Apache PDFBox
- LangChain4j
- MiniLM Embeddings
- Groq AI
- Docker and Kubernetes

## Features
- PDF and TXT document upload
- Document extraction and management
- SQL storage of documents and user queries
- Document chunking and vector similarity search
- Retrieval-Augmented Generation (RAG)
- Context-aware answers with source excerpts
- Conversational Q&A and persistent history
- Docker containerization
- Local Kubernetes deployment

## Run Locally
Set GROQ_API_KEY as an environment variable.

    mvn clean package -DskipTests
    docker compose up --build -d

Open http://localhost:4201.

## Limitations
- Maximum file size: 5 MB
- Scanned PDFs are not supported
- Vector search uses Java cosine similarity
- AI responses may contain inaccuracies
- Authentication is not implemented
- Intended for local demonstration
