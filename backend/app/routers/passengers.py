from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models import Passenger
from app.schemas import PassengerCreate, PassengerResponse

router = APIRouter(prefix="/api/passengers", tags=["Passengers"])

@router.get("", response_model=List[PassengerResponse])
def get_passengers(db: Session = Depends(get_db)):
    passengers = db.query(Passenger).order_by(Passenger.is_default.desc(), Passenger.id.desc()).all()
    return passengers

@router.post("", response_model=PassengerResponse, status_code=status.HTTP_201_CREATED)
def create_passenger(passenger: PassengerCreate, db: Session = Depends(get_db)):
    # If set as default, reset previous default
    if passenger.is_default:
        db.query(Passenger).update({"is_default": False})

    new_p = Passenger(
        user_id=1,
        name=passenger.name,
        age=passenger.age,
        gender=passenger.gender,
        berth_preference=passenger.berth_preference,
        id_type=passenger.id_type or "Aadhaar Card",
        id_number_masked=passenger.id_number_masked or "XXXX-XXXX-1234",
        is_default=passenger.is_default
    )
    db.add(new_p)
    db.commit()
    db.refresh(new_p)
    return new_p

@router.put("/{passenger_id}", response_model=PassengerResponse)
def update_passenger(passenger_id: int, passenger: PassengerCreate, db: Session = Depends(get_db)):
    db_p = db.query(Passenger).filter(Passenger.id == passenger_id).first()
    if not db_p:
        raise HTTPException(status_code=404, detail="Passenger profile not found")

    if passenger.is_default:
        db.query(Passenger).update({"is_default": False})

    db_p.name = passenger.name
    db_p.age = passenger.age
    db_p.gender = passenger.gender
    db_p.berth_preference = passenger.berth_preference
    db_p.id_type = passenger.id_type
    db_p.id_number_masked = passenger.id_number_masked
    db_p.is_default = passenger.is_default

    db.commit()
    db.refresh(db_p)
    return db_p

@router.delete("/{passenger_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_passenger(passenger_id: int, db: Session = Depends(get_db)):
    db_p = db.query(Passenger).filter(Passenger.id == passenger_id).first()
    if not db_p:
        raise HTTPException(status_code=404, detail="Passenger profile not found")
    
    db.delete(db_p)
    db.commit()
    return None
