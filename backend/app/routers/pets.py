from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import models, schemas
from app.auth import get_current_user
from app.database import get_db
from app.services.breed_risks import get_breed_risks, list_breeds

router = APIRouter(prefix="/api/pets", tags=["pets"])


@router.get("/breeds", response_model=list[str])
def get_breeds():
    return list_breeds()


@router.post("", response_model=schemas.PetRead, status_code=201)
def create_pet(
    body: schemas.PetCreate,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    pet = models.Pet(**body.model_dump(), owner_id=user.id)
    db.add(pet)
    db.commit()
    db.refresh(pet)
    return pet


@router.get("", response_model=list[schemas.PetRead])
def list_pets(
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    return db.query(models.Pet).filter(models.Pet.owner_id == user.id).all()


@router.get("/{pet_id}", response_model=schemas.PetRead)
def get_pet(
    pet_id: str,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    pet = _get_pet_or_404(pet_id, user.id, db)
    return pet


@router.patch("/{pet_id}", response_model=schemas.PetRead)
def update_pet(
    pet_id: str,
    body: schemas.PetUpdate,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    pet = _get_pet_or_404(pet_id, user.id, db)
    for field, value in body.model_dump(exclude_none=True).items():
        setattr(pet, field, value)
    db.commit()
    db.refresh(pet)
    return pet


@router.delete("/{pet_id}", status_code=204)
def delete_pet(
    pet_id: str,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    pet = _get_pet_or_404(pet_id, user.id, db)
    db.delete(pet)
    db.commit()


@router.get("/{pet_id}/breed-risks", response_model=schemas.BreedRiskRead)
def breed_risk(
    pet_id: str,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    pet = _get_pet_or_404(pet_id, user.id, db)
    conditions = get_breed_risks(pet.breed, pet.age_years)
    return {"breed": pet.breed, "conditions": conditions}


def _get_pet_or_404(pet_id: str, owner_id: str, db: Session) -> models.Pet:
    pet = (
        db.query(models.Pet)
        .filter(models.Pet.id == pet_id, models.Pet.owner_id == owner_id)
        .first()
    )
    if not pet:
        raise HTTPException(status_code=404, detail="Pet not found")
    return pet
