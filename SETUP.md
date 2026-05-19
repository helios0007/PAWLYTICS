# Pawlytics Setup

## Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+

## Backend (FastAPI)
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt

# Copy and edit environment
copy .env.example .env
# Update DATABASE_URL in .env

python -m uvicorn app.main:app --reload
# API docs: http://localhost:8000/docs
```

## Frontend (Vite + React)
```bash
cd frontend
npm install
npm run dev
# App: http://localhost:5173
```

## Live Explore Data (Barcelona)
The Explore page uses OpenStreetMap/Overpass (no API key needed). Results depend on what’s available in OSM. If you need photos/ratings/reviews, swap to a paid provider (Google Places, Yelp, etc.).

## Common Issues
- **DB connection error**: verify PostgreSQL is running and DATABASE_URL points to a valid database.
- **CORS errors**: backend allows http://localhost:5173 by default (see `backend/app/main.py`).
