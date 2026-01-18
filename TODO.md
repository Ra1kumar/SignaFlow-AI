# SignaFlow AI MVP Development TODO

## Project Setup
- [x] Create project folder structure (backend/, frontend/, docs/)
- [ ] Initialize backend with FastAPI
- [ ] Initialize frontend with Next.js and Tailwind CSS
- [ ] Set up requirements.txt and package.json

## Backend Development (Python + FastAPI)
- [x] Create main.py with FastAPI app and CORS
- [x] Implement POST /upload endpoint for PDF upload
- [x] Implement POST /analyze endpoint for AI clause extraction and risk scoring
- [x] Implement GET /contracts/{id} endpoint
- [x] Implement GET /dashboard endpoint for aggregated metrics
- [x] Add PDF text extraction using pdfplumber
- [x] Implement AI logic with LLM-based analysis (with mock fallback)
- [x] Add mock signature workflow logic
- [x] Create models.py for data structures
- [x] Create utils.py for helper functions

## AI Logic
- [x] Implement prompt-based clause extraction
- [x] Add rule-based + LLM hybrid risk scoring
- [x] Ensure deterministic output for demo stability
- [x] Add plain-English explanations

## Frontend Development (Next.js + React + Tailwind)
- [x] Create upload page with drag & drop PDF
- [x] Create analysis page for clauses and risks
- [x] Create dashboard page with metrics cards and charts
- [x] Implement clean startup-style UI
- [x] Add status badges (High/Medium/Low)
- [x] Add loading states and error handling

## DevOps & Deployment
- [x] Create vercel.json for Vercel deployment
- [x] Ensure backend is serverless-compatible
- [x] Add environment variable support for AI API key
- [x] Test deployment configuration

## Documentation
- [x] Write README.md with problem, solution, tech stack, local run, Vercel deploy
- [x] Create architecture diagram (ASCII)

## Demo Readiness
- [x] Add mock data for no PDF scenarios
- [x] Ensure no external dependencies break demo
- [x] Test full flow end-to-end
