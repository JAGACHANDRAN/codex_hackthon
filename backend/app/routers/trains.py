import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional

from app.database import get_db
from app.models import TrainSearch, Train
from app.schemas import (
    TrainSearchRequest,
    NLPSearchRequest,
    TrainResponse,
    WaitlistPredictRequest,
    WaitlistPredictResponse
)
from app.services.train_service import train_service
from app.services.ai_service import ai_service

router = APIRouter(prefix="/api", tags=["Trains"])

@router.post("/search-trains", response_model=List[TrainResponse])
def search_trains(req: TrainSearchRequest, db: Session = Depends(get_db)):
    # Save search log
    search_log = TrainSearch(
        source=req.source,
        destination=req.destination,
        travel_date=req.date,
        query_raw=f"{req.source} -> {req.destination} on {req.date}"
    )
    db.add(search_log)
    db.commit()

    results = train_service.search_trains(
        db=db,
        source=req.source,
        destination=req.destination,
        travel_date=req.date,
        travel_class=req.travel_class,
        quota=req.quota
    )
    return results

@router.post("/nlp-search")
def nlp_search(req: NLPSearchRequest, db: Session = Depends(get_db)):
    parsed = ai_service.parse_natural_language_query(req.query)
    
    search_log = TrainSearch(
        source=parsed["source"],
        destination=parsed["destination"],
        travel_date=parsed["date"],
        query_raw=req.query,
        parsed_json=json.dumps(parsed)
    )
    db.add(search_log)
    db.commit()

    trains = train_service.search_trains(
        db=db,
        source=parsed["source"],
        destination=parsed["destination"],
        travel_date=parsed["date"],
        travel_class=parsed.get("travel_class", "3A"),
        quota=parsed.get("quota", "TQ")
    )

    return {
        "parsed_query": parsed,
        "trains": trains
    }

@router.post("/recommendation", response_model=List[TrainResponse])
def get_recommendations(req: TrainSearchRequest, db: Session = Depends(get_db)):
    return train_service.search_trains(
        db=db,
        source=req.source,
        destination=req.destination,
        travel_date=req.date,
        travel_class=req.travel_class,
        quota=req.quota
    )

@router.post("/waitlist-prediction", response_model=WaitlistPredictResponse)
def predict_waitlist(req: WaitlistPredictRequest, db: Session = Depends(get_db)):
    train = db.query(Train).filter(Train.number == req.train_number).first()
    train_name = train.name if train else f"Train #{req.train_number}"
    
    current_status = req.current_status or "WL 12"
    pred = ai_service.predict_waitlist_confirmation(
        train_number=req.train_number,
        train_name=train_name,
        travel_class=req.travel_class,
        current_status=current_status,
        travel_date=req.travel_date
    )
    return pred
