# Autonomous AI Agent Platform

A full-stack always-on AI agent platform built with the **MERN stack**, **Vercel AI SDK**, **OpenRouter**, **Browserbase**, and **Stagehand**. Create and manage multiple custom AI agents, chat interactively, assign autonomous background tasks, monitor live execution logs, and access generated reports, code files, and images.

## Features

- **Multi-Agent Workspace** — Create and manage custom AI agents from **7 pre-built templates** (`Research Bot`, `Marketing Bot`, `Data Analyst`, `Coding Assistant`, `Personal Assistant`, `Report Writer`, `Image Studio`) with per-agent system instructions and tool toggles.
- **Interactive Chat & Autonomous Background Tasks** — Chat with agents using recent conversation context or delegate background tasks with live execution tracking, cancellation (`AbortController`), retry support, and a per-user concurrency limit (3 active tasks).
- **20-Step Agentic Tool-Calling Loop** — Unified execution engine built on the Vercel AI SDK (`generateText` + `stepCountIs(20)`) with a raw-findings synthesis fallback when a model returns empty text after tool calls.
- **Web Search & Cloud Browser Automation** — Real-time web search via **Browserbase** and headless cloud browser sessions powered by **Stagehand** for navigating pages and extracting readable text/links, with automatic session cleanup.
- **Live Execution Timeline & Browser Logs** — Real-time task progress logs and visited browser actions persisted in MongoDB (capped with `$slice`: 100 logs, 60 browser actions) and polled live every 2 seconds.
- **Reports, Code Files & Image Generation** — Agents can generate downloadable files (`.md`, `.csv`, `.json`, `.txt`, `.py`, `.ts`, `.js`, `.html`, etc.) and multimodal AI images via **OpenRouter**, stored as private binary buffers in MongoDB (`select: false`).
- **Authentication & Security** — HTTP-only JWT cookie authentication with `bcrypt` password hashing, plus **SSRF protection** on the agent's `http_request` tool (DNS resolution, private IPv4/IPv6 CIDR blocklist via `net.BlockList`, disabled redirects, and sensitive header sanitization).

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, Tailwind CSS v4, React Router v7, Axios, `react-markdown`, `remark-gfm`, Lucide Icons |
| **Backend** | Node.js, Express 5, MongoDB, Mongoose 9 |
| **AI & Agents** | Vercel AI SDK (`ai`), OpenRouter (`@openrouter/ai-sdk-provider`), Zod |
| **Browser & Search** | Browserbase (`@browserbasehq/sdk`), Stagehand (`@browserbasehq/stagehand`) |
| **Auth & Security** | JWT (`jsonwebtoken`), `bcrypt`, `cookie-parser`, SSRF CIDR guard |

## Project Structure

```text
├── client/                  # React + Vite frontend
│   └── src/
│       ├── components/      # Layout & reusable UI components
│       ├── context/         # Auth context
│       ├── pages/           # Dashboard, Bots, Wizard, Chat, Tasks, TaskDetail, Files, Login
│       ├── services/        # Axios API client
│       └── utils/           # Bot templates & formatting helpers
└── server/                  # Express + MongoDB backend
    ├── config/              # Database & OpenRouter provider setup
    ├── controllers/         # Auth, bots, chat, tasks, files controllers
    ├── data/                # Shared constants, validation & prompt helpers
    ├── middleware/          # JWT cookie auth middleware
    ├── models/              # User, Bot, Task, ChatSession, FileRecord schemas
    ├── routes/              # REST API routes
    └── services/            # Agent engine, browser service, tool registry, file storage
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB database (local or Atlas)
- [OpenRouter](https://openrouter.ai/) API key
- [Browserbase](https://www.browserbase.com/) API key (and optional Project ID)

### 1. Clone the repository

```bash
git clone https://github.com/Aashu12883/autonomous-ai-agent-platform.git
cd autonomous-ai-agent-platform
```

### 2. Configure environment variables

Create `server/.env`:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173

OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_BASE_URL=
OPENROUTER_MODEL_NAME=your_text_model_id
OPENROUTER_IMAGE_MODEL=your_image_model_id

BROWSERBASE_API_KEY=your_browserbase_api_key
BROWSERBASE_PROJECT_ID=your_browserbase_project_id
```

Create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

### 3. Install dependencies and run

Backend:

```bash
cd server
npm install
npm run server
```

Frontend (in a separate terminal):

```bash
cd client
npm install
npm run dev
```

## API Overview

- `POST /api/auth/signup`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/auth/me`
- `GET /api/bots`, `POST /api/bots`, `GET /api/bots/:id`, `DELETE /api/bots/:id`
- `GET /api/tasks/dashboard`, `GET /api/tasks`, `POST /api/tasks`, `GET /api/tasks/:id`, `POST /api/tasks/:id/cancel`, `POST /api/tasks/:id/retry`, `DELETE /api/tasks/:id`
- `GET /api/chat/:botId`, `POST /api/chat/:botId/messages`, `DELETE /api/chat/:botId`
- `GET /api/files`, `GET /api/files/:id/download`, `DELETE /api/files/:id`
