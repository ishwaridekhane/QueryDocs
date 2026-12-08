# QueryDocs

**Intelligent Document Search & Q&A Platform**

QueryDocs enables users to upload documents and ask natural-language questions about their contents. Retrieval-Augmented Generation (RAG) supplies relevant excerpts to a language model for context-aware answers.

## Features

- PDF and TXT upload, text extraction and document library
- Overlapping text chunks and MiniLM vector embeddings
- Document-specific cosine similarity search
- AI-generated answers with source excerpts
- Persistent document metadata, embeddings and question history

## Architecture

```text
Angular / Nginx → Spring Boot REST API → PostgreSQL
                         ↓
              PDFBox → chunks → MiniLM embeddings
                         ↓
              Top 3 relevant chunks → Groq LLM
```

| Layer | Technology |
|---|---|
| Frontend | Angular, TypeScript, Nginx |
| Backend | Java, Spring Boot, Spring Data JPA |
| Database | PostgreSQL |
| AI | LangChain4j, all-MiniLM-L6-v2, Groq GPT-OSS-20B |
| Document processing | Apache PDFBox |
| Deployment | Docker Compose, Kubernetes |

## Retrieval workflow

1. Extract and normalize document text.
2. Split text into 120-word chunks with 20-word overlap.
3. Generate embeddings and store them in PostgreSQL.
4. Embed the question with the preceding question and retrieve the three most similar chunks.
5. Generate an answer using the retrieved excerpts and save the conversation history.

Vector similarity is calculated in Java; a dedicated vector database is not required.

## Getting started

Prerequisites: Java 17 or newer, Maven, Docker Desktop with Compose, and a Groq API key. Set `GROQ_API_KEY` in your shell environment.

```sh
mvn clean package -DskipTests
docker compose up --build -d
```

Open http://localhost:4201.

For local Kubernetes, build the images, create the `querydocs` namespace and the `querydocs-secrets` secret with `DB_PASSWORD` and `GROQ_API_KEY`.

```sh
kubectl -n querydocs apply -f k8s/deployment.yaml
kubectl -n querydocs port-forward service/frontend 4201:80
```

## Limitations

- Text-based PDF/TXT only; maximum 5 MB and 100,000 extracted characters.
- Follow-up context uses the preceding question, not the entire conversation.
- Source-grounded prompting reduces but does not eliminate inaccurate answers.
- No authentication or OCR. Use non-sensitive sample documents; retrieved excerpts are sent to an external AI service.

## Author

Ishwari Dekhane — B.Tech Computer Science & Engineering (AI & Analytics).
