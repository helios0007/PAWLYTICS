import uuid
from datetime import datetime

from sqlalchemy import (
    Boolean, Column, DateTime, Float, Integer,
    String, Text, ForeignKey, JSON, Date,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.database import Base


def gen_uuid():
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    email = Column(String, unique=True, nullable=False, index=True)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    is_active = Column(Boolean, default=True)

    pets = relationship("Pet", back_populates="owner", cascade="all, delete-orphan")


class Pet(Base):
    __tablename__ = "pets"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    owner_id = Column(UUID(as_uuid=False), ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    breed = Column(String, nullable=False)
    species = Column(String, default="dog")
    age_years = Column(Float, nullable=False)
    weight_kg = Column(Float)
    sex = Column(String)  # male | female
    neutered = Column(Boolean, default=False)
    photo_url = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="pets")
    logs = relationship("DailyLog", back_populates="pet", cascade="all, delete-orphan")


class DailyLog(Base):
    __tablename__ = "daily_logs"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    pet_id = Column(UUID(as_uuid=False), ForeignKey("pets.id"), nullable=False)
    log_date = Column(Date, nullable=False)
    energy_level = Column(Integer)        # 1-5
    appetite = Column(String)             # decreased | normal | increased | not_fed
    mood = Column(String)                 # sad | neutral | happy | excited
    sleep_hours = Column(Float)
    walk_hours = Column(Float, default=0)
    play_hours = Column(Float, default=0)
    weight_kg = Column(Float)
    symptoms = Column(JSON, default=list) # ["vomiting", "limping", ...]
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Computed fields stored for perf
    health_score = Column(Float)
    risk_level = Column(String)           # MONITOR | VET_SOON | URGENT
    explanation = Column(Text)

    pet = relationship("Pet", back_populates="logs")
