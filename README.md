# URL Summarizer

Paste a URL, get an AI summary. React (Vite) frontend, FastAPI backend, Groq free tier.

## Run locally

Needs Python 3.10+, Node 20+ and a free Groq key from https://console.groq.com/keys

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env           # put GROQ_API_KEY in backend/.env
uvicorn index:app --reload     # http://localhost:8000
```

### Frontend (second terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev                    # http://localhost:5173
```

## Deploy on Vercel

Create two Vercel projects from this repo.

1. Backend: Root Directory `backend`. Add `GROQ_API_KEY` as an environment variable. Deploy.
2. Frontend: Root Directory `frontend`, preset Vite. Set `VITE_API_URL` to the backend URL (no trailing slash). Deploy.
3. In the backend project set `ALLOWED_ORIGINS` to the frontend URL, then redeploy.

## Limitations

- Static HTML only; JavaScript-rendered and bot-protected pages are not supported.
- Only the first 12,000 characters of a page are summarized.
- Private network addresses are blocked, but DNS rebinding is not fully prevented.
- No rate limiting.
