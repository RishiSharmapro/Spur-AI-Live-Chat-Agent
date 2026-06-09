# Spur AI Live Chat Agent

A full-stack AI-powered customer support chat application built as part of the Spur Founding Full-Stack Engineer Take-Home Assignment.

The application allows users to chat with an AI support agent, persist conversations, restore chat history after page refreshes, and receive contextual responses powered by Google's Gemini model.

---

## Features

* AI-powered customer support chat
* Persistent conversation history
* Conversation restoration after page refresh
* New Chat functionality
* Typing indicator while AI is generating responses
* Auto-scroll to latest message
* Input validation and error handling
* Responsive user interface
* Session-based conversation management
* Context-aware AI responses using conversation history

---

## Tech Stack

### Frontend

* React
* TypeScript
* Vite
* Tailwind CSS

### Backend

* Node.js
* Express.js
* TypeScript
* Prisma ORM

### Database

* SQLite

### AI

* Google Gemini Flash

### Deployment

* Frontend: Vercel
* Backend: Render

---

## Architecture Overview

### Frontend

The frontend is responsible for:

* Rendering the chat interface
* Managing UI state
* Sending messages to the backend
* Restoring conversation history
* Handling loading and error states

### Backend

The backend is responsible for:

* Conversation management
* Message persistence
* Conversation history retrieval
* Gemini integration
* Input validation
* Error handling

### Database

The application stores:

#### Conversations

| Field     | Description             |
| --------- | ----------------------- |
| id        | Conversation identifier |
| createdAt | Creation timestamp      |

#### Messages

| Field          | Description             |
| -------------- | ----------------------- |
| id             | Message identifier      |
| conversationId | Associated conversation |
| sender         | USER or AI              |
| text           | Message content         |
| createdAt      | Creation timestamp      |

---

## Project Structure

```text
project-root/
│
├── backend/
│   ├── prisma/
│   ├── src/
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```

---

## Local Setup

### 1. Clone Repository

```bash
git clone https://github.com/RishiSharmapro/Spur-AI-Live-Chat-Agent.git
cd Spur-AI-Live-Chat-Agent
```

---

## Backend Setup

Navigate to backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create `.env`:

```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY=your_gemini_api_key
```

Run database migrations:

```bash
npx prisma migrate dev
```

Generate Prisma client:

```bash
npx prisma generate
```

Start development server:

```bash
npm run dev
```

Backend will run on:

```text
http://localhost:3000
```

---

## Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:3000
```

Start frontend:

```bash
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

## Environment Variables

### Backend

```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY=your_gemini_api_key
```

### Frontend

```env
VITE_API_URL=http://localhost:3000
```

---

## API Endpoints

### Send Message

```http
POST /chat/message
```

Request:

```json
{
  "message": "What is your return policy?",
  "conversationId": "optional"
}
```

Response:

```json
{
  "reply": "Returns are accepted within 30 days.",
  "conversationId": "conversation-id"
}
```

---

### Get Conversation Messages

```http
GET /chat/conversation/:id
```

Returns all messages associated with a conversation.

---

## LLM Integration

The application uses Google's Gemini Flash model.

The backend:

1. Retrieves previous conversation messages.
2. Constructs a prompt using:

   * System instructions
   * Store knowledge
   * Conversation history
   * Current user message
3. Sends the prompt to Gemini.
4. Returns the generated response.

Store knowledge includes:

* Shipping policy
* Return policy
* Support hours

This allows the AI to answer common customer support questions reliably.

---

## Error Handling

The application handles:

* Empty messages
* Excessively long messages
* Invalid conversation IDs
* Gemini API failures
* Missing environment variables
* Network failures

When the AI service is unavailable, users receive a friendly error message rather than a server crash.

---

## Design Decisions

### SQLite + Prisma

SQLite was chosen to keep setup simple and fast for the exercise while still providing proper persistence through Prisma.

### Session-Based Conversations

Conversation IDs are stored in local storage, allowing users to refresh the page and continue existing conversations without authentication.

### Service Layer for Gemini

Gemini integration is isolated in a dedicated service to keep routing logic clean and make future model changes easier.

---

## Trade-Offs

* SQLite was chosen over PostgreSQL to reduce setup complexity.
* Authentication was intentionally omitted as it was not required.
* A simple prompt-based knowledge system was used instead of retrieval-augmented generation (RAG).

---

## Deployment

### Frontend

Deployed using Vercel.

### Backend

Deployed using Render.

---

## Author
**Rishi Sharma**

- 🌐 [Portfolio](https://rishisharmapro.vercel.app)
- 💼 [GitHub](https://github.com/RishiSharmapro)


