import json
import random
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.models import Booking, Train, Passenger
from app.schemas import BookingCreateRequest, BookingResponse

router = APIRouter(prefix="/api", tags=["Bookings"])

@router.post("/book-ticket", response_model=BookingResponse, status_code=status.HTTP_201_CREATED)
def book_ticket(req: BookingCreateRequest, db: Session = Depends(get_db)):
    train = db.query(Train).filter(Train.number == req.train_number).first()
    if not train:
        raise HTTPException(status_code=404, detail="Selected train not found")

    passengers = db.query(Passenger).filter(Passenger.id.in_(req.passenger_ids)).all()
    if not passengers:
        # Fallback to default passengers if specified IDs are invalid
        passengers = db.query(Passenger).limit(2).all()

    # Generate 10-digit PNR starting with 4, 6, or 8
    prefix = random.choice(["458", "621", "834"])
    suffix = f"{random.randint(1000000, 9999999)}"
    pnr = f"{prefix}{suffix}"

    # Calculate simulated seat allocations
    cls = req.travel_class
    coach_prefix = "B" if cls == "3A" else "A" if cls == "2A" else "H" if cls == "1A" else "S"
    coach_num = random.randint(1, 5)
    coach = f"{coach_prefix}{coach_num}"

    seats = []
    passengers_summary = []
    base_seat = random.randint(1, 48)

    for idx, p in enumerate(passengers):
        s_num = base_seat + idx
        berth = p.berth_preference if p.berth_preference != "No Preference" else random.choice(["Lower", "Middle", "Upper", "Side Lower"])
        seat_obj = {
            "passenger_name": p.name,
            "age": p.age,
            "gender": p.gender,
            "coach": coach,
            "seat_number": s_num,
            "berth_type": berth,
            "status": "CONFIRMED"
        }
        seats.append(seat_obj)
        
        passengers_summary.append({
            "id": p.id,
            "name": p.name,
            "age": p.age,
            "gender": p.gender,
            "berth_preference": berth,
            "id_type": p.id_type
        })

    total_fare = train.base_fare * len(passengers)
    if req.quota == "TQ":
        total_fare += (150.0 * len(passengers)) # Tatkal surcharge simulation

    new_booking = Booking(
        pnr=pnr,
        user_id=1,
        train_number=train.number,
        train_name=train.name,
        source=train.source,
        destination=train.destination,
        travel_date=req.travel_date,
        travel_class=req.travel_class,
        quota=req.quota,
        status="CONFIRMED",
        total_fare=round(total_fare, 2),
        seat_details=json.dumps(seats),
        passenger_data=json.dumps(passengers_summary)
    )

    db.add(new_booking)
    db.commit()
    db.refresh(new_booking)

    return BookingResponse(
        id=new_booking.id,
        pnr=new_booking.pnr,
        train_number=new_booking.train_number,
        train_name=new_booking.train_name,
        source=new_booking.source,
        destination=new_booking.destination,
        travel_date=new_booking.travel_date,
        travel_class=new_booking.travel_class,
        quota=new_booking.quota,
        status=new_booking.status,
        total_fare=new_booking.total_fare,
        booking_date=new_booking.booking_date,
        seats=seats,
        passengers=passengers_summary
    )

@router.get("/bookings", response_model=List[BookingResponse])
def get_all_bookings(db: Session = Depends(get_db)):
    bookings = db.query(Booking).order_by(Booking.id.desc()).all()
    res = []
    for b in bookings:
        seats = json.loads(b.seat_details) if isinstance(b.seat_details, str) else b.seat_details
        passengers = json.loads(b.passenger_data) if isinstance(b.passenger_data, str) else b.passenger_data
        res.append(BookingResponse(
            id=b.id,
            pnr=b.pnr,
            train_number=b.train_number,
            train_name=b.train_name,
            source=b.source,
            destination=b.destination,
            travel_date=b.travel_date,
            travel_class=b.travel_class,
            quota=b.quota,
            status=b.status,
            total_fare=b.total_fare,
            booking_date=b.booking_date,
            seats=seats,
            passengers=passengers
        ))
    return res

@router.get("/bookings/{pnr}", response_model=BookingResponse)
def get_booking_by_pnr(pnr: str, db: Session = Depends(get_db)):
    b = db.query(Booking).filter(Booking.pnr == pnr).first()
    if not b:
        raise HTTPException(status_code=404, detail="PNR record not found")

    seats = json.loads(b.seat_details) if isinstance(b.seat_details, str) else b.seat_details
    passengers = json.loads(b.passenger_data) if isinstance(b.passenger_data, str) else b.passenger_data

    return BookingResponse(
        id=b.id,
        pnr=b.pnr,
        train_number=b.train_number,
        train_name=b.train_name,
        source=b.source,
        destination=b.destination,
        travel_date=b.travel_date,
        travel_class=b.travel_class,
        quota=b.quota,
        status=b.status,
        total_fare=b.total_fare,
        booking_date=b.booking_date,
        seats=seats,
        passengers=passengers
    )
