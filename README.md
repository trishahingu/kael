# 🧠 KAEL - Personal AI Operating System

> **Beyond Conversation. Toward Intelligent Memory.**

KAEL is an AI-powered Personal Operating System designed to become your digital cognitive companion. It combines conversational AI, semantic memory, intelligent retrieval, and productivity features into one unified platform.

---

## ✨ Current Features

### 🔐 Authentication
- JWT Authentication
- Secure User Registration & Login
- Protected API Endpoints
- Password Hashing with Passlib & Bcrypt

### 🧠 AI Memory System
- Store Personal Memories
- AI-Generated Embeddings
- Semantic Memory Retrieval
- Cosine Similarity Search
- AI Memory Classification
- Memory Categories
- Importance Scoring
- Tags Support

### 🤖 AI Chat
- Gemini AI Integration
- Retrieval-Augmented Generation (RAG)
- Context-Aware Responses
- Personalized Memory-Based Conversations

### 🗄 Database
- PostgreSQL
- SQLAlchemy ORM
- JSON Embedding Storage
- Optimized Memory Management

---

# 🏗 Tech Stack

## Backend
- FastAPI
- Python 3.13
- SQLAlchemy
- PostgreSQL
- JWT Authentication

## AI
- Google Gemini API
- Sentence Transformers
- NumPy
- Cosine Similarity

## Database
- PostgreSQL
- JSON Embeddings

---

# 📂 Project Structure

```
backend/
│
├── app/
│   ├── ai/
│   │   ├── embeddings.py
│   │   ├── similarity.py
│   │   ├── retrieval.py
│   │   ├── gemini.py
│   │   ├── prompts.py
│   │   └── memory_classifier.py
│   │
│   ├── api/
│   │   ├── auth.py
│   │   ├── users.py
│   │   ├── memory.py
│   │   └── chat.py
│   │
│   ├── models/
│   ├── schemas/
│   ├── services/
│   ├── core/
│   └── main.py
│
├── requirements.txt
└── .env
```

---

# 🚀 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | `/auth/register` |
| POST | `/auth/login` |

## Users

| Method | Endpoint |
|---------|----------|
| GET | `/users/me` |

## Memory

| Method | Endpoint |
|---------|----------|
| POST | `/memory/` |
| GET | `/memory/` |
| PUT | `/memory/{memory_id}` |
| DELETE | `/memory/{memory_id}` |
| GET | `/memory/search` |
| GET | `/memory/category/{category}` |

## Chat

| Method | Endpoint |
|---------|----------|
| POST | `/chat/` |

---

# 🧠 AI Pipeline

```
User
   │
   ▼
Authentication
   │
   ▼
Store Memory
   │
   ▼
Generate Embedding
   │
   ▼
Store in PostgreSQL
   │
   ▼
Semantic Search
   │
   ▼
Gemini AI
   │
   ▼
Personalized Response
```

---

# ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/yourusername/KAEL.git
cd KAEL/backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it:

### Windows

```bash
venv\Scripts\activate
```

### Linux/macOS

```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure environment variables:

```env
DATABASE_URL=your_database_url
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
GEMINI_API_KEY=your_gemini_api_key
```

Run the server:

```bash
python -m uvicorn app.main:app --reload
```

Open Swagger UI:

```
http://127.0.0.1:8000/docs
```

---

# 📈 Roadmap

## ✅ Version 0.1
- JWT Authentication
- Memory Storage
- AI Chat
- Semantic Search
- AI Memory Classification

## 🚧 Version 0.2
- Memory CRUD
- Smart Search
- Memory Dashboard
- Category Filters

## 🔜 Version 0.3
- PDF Upload
- Document RAG
- OCR Support
- AI Notes

## 🔜 Version 0.4
- AI Planner
- Calendar Integration
- Smart Reminders
- Daily Journal

## 🔜 Version 1.0
- React Dashboard
- Flutter Mobile App
- Voice Assistant
- Digital Cognitive Twin

---

# 👩‍💻 Developer

**Trisha Hingu**

B.Sc. IT Student | AI Developer | Full Stack Developer

### Skills
- Python
- FastAPI
- Laravel
- React
- Flutter
- PostgreSQL
- AI & Machine Learning

---

# 📄 License

This project is licensed under the MIT License.

---

⭐ If you like this project, consider giving it a star on GitHub!
