# Pawlytics — Pet Health Monitoring App

Hybrid pet-wellness monitoring: breed-risk context, daily logs, and rule-based triage.

## Quick Start

### 1. PostgreSQL Setup
```sql
CREATE DATABASE pawcare;
```

### 2. Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt

# Copy and edit environment
copy .env.example .env
# Edit DATABASE_URL in .env

python -m uvicorn app.main:app --reload
# API docs: http://localhost:8000/docs
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
# App: http://localhost:5173
```

## Architecture

```
backend/
  app/
    main.py              FastAPI app, CORS, table creation
    models.py            SQLAlchemy models (User, Pet, DailyLog)
    schemas.py           Pydantic request/response schemas
    auth.py              JWT auth, password hashing
    config.py            Settings from .env
    database.py          SQLAlchemy session
    routers/
      auth.py            POST /api/auth/register|login, GET /api/auth/me
      pets.py            CRUD /api/pets, breed risk
      logs.py            CRUD /api/pets/{id}/logs, health summary
    services/
      health_engine.py   Rules-based triage (all 6 subsystems)
      breed_risks.py     VetCompass/OFA breed prevalence data

frontend/
  src/
    api/client.ts        Axios client + auth/pets/logs API helpers
    context/AuthContext  JWT auth state
    pages/
      LoginPage          Email/password sign-in
      RegisterPage       Account creation
      OnboardingPage     3-step pet profile wizard
      HomePage           Main dashboard (avatar, score, log, trends)
    components/
      PetAvatar3D        Three.js animated dog avatar
      HealthScoreCard    Gauge + risk level + explanation
      TrendTimeline      Recharts 30-day health score graph
      BreedRiskPanel     Breed condition prevalence bars
      LogForm            Daily health log modal
```

## Health Intelligence Engine

Six subsystems (Layer 6 of 8-layer architecture):

| Subsystem | What it does |
|-----------|-------------|
| Baseline Engine | Compares today vs 30-day personal average |
| Breed-Risk Engine | Applies VetCompass/OFA breed prevalence |
| Symptom Triage | Rule tree → MONITOR / VET_SOON / URGENT |
| Anomaly Detector | Flags >30% activity drop, >5% weight change |
| Risk Scorer | Weighted composite 0-100 |
| Explanation Generator | Template-based plain-language output |

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /api/auth/register | Create account |
| POST | /api/auth/login | Get JWT token |
| GET | /api/auth/me | Current user |
| GET | /api/pets/breeds | Available breeds |
| POST | /api/pets | Create pet |
| GET | /api/pets | List pets |
| GET | /api/pets/{id}/breed-risks | Breed risk data |
| POST | /api/pets/{id}/logs | Create daily log (runs health engine) |
| GET | /api/pets/{id}/logs | List logs |
| GET | /api/pets/{id}/logs/summary | Latest health summary |
