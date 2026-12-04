# Santa's Workshop

Chat with Father Christmas. React + FastAPI + Google ADK (Gemini 3.5 Flash).

## Run locally

1. `cp .env.example .env` and add your `GOOGLE_API_KEY`
2. Backend: `cd backend && uv run uvicorn app.main:app --reload --port 8000`
3. Frontend (new terminal): `cd frontend && npm install && npm run dev`
4. Open http://localhost:5173