from datetime import date, timedelta
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app import models, schemas
from app.auth import get_current_user
from app.database import get_db
from app.services.health_engine import (
    LogSnapshot, PetContext, evaluate_health, compute_trend,
)

router = APIRouter(prefix="/api/pets/{pet_id}/logs", tags=["logs"])


def _get_pet_or_404(pet_id: str, owner_id: str, db: Session) -> models.Pet:
    pet = (
        db.query(models.Pet)
        .filter(models.Pet.id == pet_id, models.Pet.owner_id == owner_id)
        .first()
    )
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    return pet


def _db_log_to_snapshot(log: models.DailyLog) -> LogSnapshot:
    return LogSnapshot(
        energy_level=log.energy_level,
        appetite=log.appetite,
        sleep_hours=log.sleep_hours,
        walk_hours=log.walk_hours or 0,
        play_hours=log.play_hours or 0,
        weight_kg=log.weight_kg,
        symptoms=log.symptoms or [],
    )


@router.post("", response_model=schemas.DailyLogRead, status_code=201)
def create_log(
    pet_id: str,
    body: schemas.DailyLogCreate,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    pet = _get_pet_or_404(pet_id, user.id, db)

    # Fetch last 30 days of logs for baseline
    cutoff = body.log_date - timedelta(days=30)
    history_rows = (
        db.query(models.DailyLog)
        .filter(
            models.DailyLog.pet_id == pet_id,
            models.DailyLog.log_date >= cutoff,
            models.DailyLog.log_date < body.log_date,
        )
        .order_by(models.DailyLog.log_date)
        .all()
    )
    history = [_db_log_to_snapshot(r) for r in history_rows]

    # Fetch last 7 health scores for trend
    recent_score_rows = (
        db.query(models.DailyLog.health_score)
        .filter(
            models.DailyLog.pet_id == pet_id,
            models.DailyLog.health_score.isnot(None),
        )
        .order_by(models.DailyLog.log_date.desc())
        .limit(7)
        .all()
    )
    recent_scores = [r[0] for r in reversed(recent_score_rows)]

    current_snapshot = LogSnapshot(
        energy_level=body.energy_level,
        appetite=body.appetite,
        sleep_hours=body.sleep_hours,
        walk_hours=body.walk_hours,
        play_hours=body.play_hours,
        weight_kg=body.weight_kg,
        symptoms=body.symptoms,
    )
    pet_ctx = PetContext(
        breed=pet.breed,
        age_years=pet.age_years,
        sex=pet.sex,
        neutered=pet.neutered,
    )

    result = evaluate_health(current_snapshot, pet_ctx, history, recent_scores)

    log = models.DailyLog(
        pet_id=pet_id,
        **body.model_dump(),
        health_score=result.health_score,
        risk_level=result.risk_level,
        explanation=result.explanation,
    )
    db.add(log)

    # Update pet weight if provided
    if body.weight_kg:
        pet.weight_kg = body.weight_kg

    db.commit()
    db.refresh(log)
    return log


@router.get("", response_model=list[schemas.DailyLogRead])
def list_logs(
    pet_id: str,
    days: int = Query(default=30, ge=1, le=365),
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    _get_pet_or_404(pet_id, user.id, db)
    cutoff = date.today() - timedelta(days=days)
    return (
        db.query(models.DailyLog)
        .filter(
            models.DailyLog.pet_id == pet_id,
            models.DailyLog.log_date >= cutoff,
        )
        .order_by(models.DailyLog.log_date.desc())
        .all()
    )


@router.get("/summary", response_model=schemas.HealthSummary)
def health_summary(
    pet_id: str,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    from app.services.breed_risks import get_breed_risks

    pet = _get_pet_or_404(pet_id, user.id, db)

    latest = (
        db.query(models.DailyLog)
        .filter(models.DailyLog.pet_id == pet_id)
        .order_by(models.DailyLog.log_date.desc())
        .first()
    )

    if not latest:
        breed_risks = get_breed_risks(pet.breed, pet.age_years)
        return schemas.HealthSummary(
            health_score=75.0,
            risk_level="MONITOR",
            explanation="No logs yet. Start logging daily to get health insights.",
            trend="stable",
            avg_score_7d=None,
            avg_score_30d=None,
            breed_risks=breed_risks,
        )

    # 7-day average
    cutoff_7d = date.today() - timedelta(days=7)
    scores_7d = [
        r[0]
        for r in db.query(models.DailyLog.health_score)
        .filter(
            models.DailyLog.pet_id == pet_id,
            models.DailyLog.log_date >= cutoff_7d,
            models.DailyLog.health_score.isnot(None),
        )
        .all()
    ]
    avg_7d = sum(scores_7d) / len(scores_7d) if scores_7d else None

    # 30-day average
    cutoff_30d = date.today() - timedelta(days=30)
    scores_30d = [
        r[0]
        for r in db.query(models.DailyLog.health_score)
        .filter(
            models.DailyLog.pet_id == pet_id,
            models.DailyLog.log_date >= cutoff_30d,
            models.DailyLog.health_score.isnot(None),
        )
        .all()
    ]
    avg_30d = sum(scores_30d) / len(scores_30d) if scores_30d else None

    trend = compute_trend(sorted(scores_7d))
    breed_risks = get_breed_risks(pet.breed, pet.age_years)

    return schemas.HealthSummary(
        health_score=latest.health_score,
        risk_level=latest.risk_level,
        explanation=latest.explanation,
        trend=trend,
        avg_score_7d=round(avg_7d, 1) if avg_7d else None,
        avg_score_30d=round(avg_30d, 1) if avg_30d else None,
        breed_risks=breed_risks,
    )
