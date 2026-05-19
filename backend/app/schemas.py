from datetime import date, datetime
from typing import List, Optional
from pydantic import BaseModel, EmailStr


# ── Auth ──────────────────────────────────────────────────────────────────────

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: Optional[str] = None


class UserRead(BaseModel):
    id: str
    email: str
    full_name: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    user_id: Optional[str] = None


# ── Pet ───────────────────────────────────────────────────────────────────────

class PetCreate(BaseModel):
    name: str
    breed: str
    species: str = "dog"
    age_years: float
    weight_kg: Optional[float] = None
    sex: Optional[str] = None
    neutered: bool = False
    photo_url: Optional[str] = None


class PetUpdate(BaseModel):
    name: Optional[str] = None
    age_years: Optional[float] = None
    weight_kg: Optional[float] = None
    sex: Optional[str] = None
    neutered: Optional[bool] = None
    photo_url: Optional[str] = None


class PetRead(BaseModel):
    id: str
    name: str
    breed: str
    species: str
    age_years: float
    weight_kg: Optional[float]
    sex: Optional[str]
    neutered: bool
    photo_url: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# ── Daily Log ─────────────────────────────────────────────────────────────────

class DailyLogCreate(BaseModel):
    log_date: date
    energy_level: Optional[int] = None       # 1-5
    appetite: Optional[str] = None
    mood: Optional[str] = None
    sleep_hours: Optional[float] = None
    walk_hours: float = 0
    play_hours: float = 0
    weight_kg: Optional[float] = None
    symptoms: List[str] = []
    notes: Optional[str] = None


class DailyLogRead(BaseModel):
    id: str
    pet_id: str
    log_date: date
    energy_level: Optional[int]
    appetite: Optional[str]
    mood: Optional[str]
    sleep_hours: Optional[float]
    walk_hours: float
    play_hours: float
    weight_kg: Optional[float]
    symptoms: List[str]
    notes: Optional[str]
    health_score: Optional[float]
    risk_level: Optional[str]
    explanation: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# ── Health ────────────────────────────────────────────────────────────────────

class BreedRiskCondition(BaseModel):
    name: str
    display_name: str
    prevalence: float
    typical_onset_age: Optional[float] = None


class BreedRiskRead(BaseModel):
    breed: str
    conditions: List[BreedRiskCondition]


class HealthSummary(BaseModel):
    health_score: float
    risk_level: str          # MONITOR | VET_SOON | URGENT
    explanation: str
    trend: str               # stable | improving | declining
    avg_score_7d: Optional[float]
    avg_score_30d: Optional[float]
    breed_risks: List[BreedRiskCondition]
