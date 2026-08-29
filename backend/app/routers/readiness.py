from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Passenger
from app.schemas import ReadinessScoreRequest, ReadinessScoreResponse
from app.services.readiness_service import readiness_service

router = APIRouter(prefix="/api", tags=["Readiness"])

@router.post("/readiness-score", response_model=ReadinessScoreResponse)
def compute_readiness_score(req: ReadinessScoreRequest, db: Session = Depends(get_db)):
    # Count valid passengers
    pass_count = len(req.passengers)
    if pass_count == 0:
        # Fallback to database passenger count if non-empty
        pass_count = db.query(Passenger).count()

    res = readiness_service.calculate_readiness_score(
        passenger_count=pass_count,
        selected_train=req.selected_train_number,
        selected_class=req.selected_class,
        travel_date=req.travel_date,
        id_proof_uploaded=req.id_proof_uploaded,
        payment_method_saved=req.payment_method_saved
    )
    return res
