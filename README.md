# SignaFlow AI

An AI-powered contract intelligence and signature workflow dashboard MVP built for hackathons.

## Problem

Legal contracts are complex documents filled with jargon and hidden risks. Businesses struggle to:
- Quickly identify key clauses and potential liabilities
- Assess contract risk levels without legal expertise
- Manage signature workflows efficiently
- Make informed decisions on contract acceptance

## Solution

SignaFlow AI provides:
- **AI-Powered Analysis**: Extracts key clauses (Termination, Payment, Liability) and scores risk levels
- **Plain-English Explanations**: Translates legal jargon into business-friendly language
- **Signature Workflow**: Tracks signer status and manages contract approvals
- **Dashboard Metrics**: Aggregated insights on contract portfolio health

## Tech Stack

### Backend
- **Python + FastAPI**: RESTful API with async support
- **PDF Processing**: pdfplumber for text extraction
- **AI Integration**: OpenAI GPT for advanced analysis (with mock fallback)
- **Data Models**: Pydantic for type safety

### Frontend
- **Next.js 14**: React framework with App Router
- **Tailwind CSS**: Utility-first styling for clean UI
- **Client-Side Routing**: Dynamic pages for upload/analysis/dashboard

### Deployment
- **Vercel**: Serverless deployment for both frontend and backend
- **Environment Variables**: Secure API key management

## Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend API   │    │   AI Service    │
│   (Next.js)     │◄──►│   (FastAPI)     │◄──►│   (OpenAI)      │
│                 │    │                 │    │                 │
│ • Upload Page   │    │ • /upload       │    │ • Clause        │
│ • Analysis Page │    │ • /analyze      │    │   Extraction    │
│ • Dashboard     │    │ • /contracts    │    │ • Risk Scoring  │
└─────────────────┘    │ • /dashboard    │    └─────────────────┘
                       └─────────────────┘
                              ▲
                              │
                       ┌─────────────────┐
                       │   Database      │
                       │   (In-Memory)   │
                       │                 │
                       │ • Contract      │
                       │   Storage       │
                       └─────────────────┘
```

## Local Development

### Prerequisites
- Python 3.9+
- Node.js 18+
- npm or yarn

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn api.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` for the frontend, backend API at `http://localhost:8000`.

## Vercel Deployment

### Prerequisites
- Vercel CLI installed (`npm i -g vercel`)
- Vercel account

### Deploy Steps
1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Set Environment Variables**:
   ```bash
   vercel env add OPENAI_API_KEY
   ```
   Enter your OpenAI API key when prompted.

5. **Redeploy**:
   ```bash
   vercel --prod
   ```

The app will be live at your Vercel domain!

## Demo Usage

1. **Upload Contract**: Drag & drop a PDF or use demo data
2. **View Analysis**: See extracted clauses, risk level, and explanations
3. **Check Dashboard**: Monitor contract metrics and signature status
4. **Signature Workflow**: Track pending/signed statuses

## API Endpoints

- `POST /api/upload` - Upload PDF contract
- `POST /api/analyze` - Analyze contract with AI
- `GET /api/contracts/{id}` - Get contract details
- `GET /api/dashboard` - Get aggregated metrics

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (optional, uses mock data if missing)

## Features

- ✅ PDF text extraction
- ✅ AI clause extraction & risk scoring
- ✅ Mock signature workflow
- ✅ Clean startup UI
- ✅ Vercel deployment ready
- ✅ Demo stability with fallbacks

## Future Enhancements

- Database integration (PostgreSQL/MongoDB)
- User authentication
- Advanced AI models
- Contract comparison
- Notification system
- Multi-language support

---

Built with ❤️ for hackathons and MVPs.
