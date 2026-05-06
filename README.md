# Nexa AI

A full-stack professional AI assistant built with Angular 21, Node.js/Express, and OpenAI GPT-4o mini.

![Nexa AI](https://img.shields.io/badge/Angular-21-red?style=flat-square&logo=angular) ![Node.js](https://img.shields.io/badge/Node.js-24-green?style=flat-square&logo=nodedotjs) ![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o%20mini-blue?style=flat-square&logo=openai) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-v3-38bdf8?style=flat-square&logo=tailwindcss)

## Features

- Conversational AI interface with professional focus
- Generate professional emails, summaries, and documents
- Real-time typing indicator and smooth animations
- Dark modern UI with responsive design
- Persistent chat history within session
- Quick-prompt shortcuts for common tasks

## Tech Stack

| Layer    | Technology             |
|----------|------------------------|
| Frontend | Angular 21, TypeScript |
| Styling  | Tailwind CSS v3        |
| Backend  | Node.js, Express       |
| AI       | OpenAI GPT-4o mini     |

## Project Structure

```
nexa-ai/
├── frontend/                   # Angular application
│   └── src/
│       └── app/
│           ├── components/     # Reusable UI components
│           │   ├── chat-message/
│           │   └── typing-indicator/
│           ├── pages/          # Route-level components
│           │   └── chat-page/
│           ├── services/       # Business logic
│           ├── models/         # TypeScript interfaces
│           └── environments/   # Environment config
└── backend/                    # Express API
    └── src/
        ├── config/             # OpenAI client config
        ├── routes/             # API route definitions
        ├── controllers/        # Request handlers
        ├── services/           # OpenAI service layer
        └── middlewares/        # Error handling
```

## Quick Start

### Prerequisites

- Node.js 18+
- OpenAI API key

### 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your OpenAI API key
npm run dev
```

The backend runs on **http://localhost:3000**

### 2. Frontend setup

```bash
cd frontend
npm install
npm start
```

The app opens at **http://localhost:4200**

### Environment variables

Create `backend/.env` from `.env.example`:

```env
PORT=3000
OPENAI_API_KEY=sk-your-openai-api-key-here
```

## API

### `POST /api/chat`

Send a message and receive an AI response.

**Request:**
```json
{
  "message": "Generate a professional onboarding email",
  "history": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ]
}
```

**Response:**
```json
{
  "message": "Subject: Welcome to the Team!..."
}
```

## Usage Examples

- **"Generate a professional onboarding email for a new developer"**
- **"Summarize these meeting notes: [paste notes]"**
- **"Write a leave request for 3 days starting Monday"**
- **"Explain microservices architecture simply"**

## License

MIT
