from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

# Passenger Schemas
class PassengerBase(BaseModel):
    name: str = Field(..., example="Rahul Sharma")
    age: int = Field(..., ge=1, le=120, example=28)
    gender: str = Field(..., example="Male") # Male, Female, Other
    berth_preference: str = Field("Lower", example="Lower")
    id_type: Optional[str] = "Aadhaar Card"
    id_number_masked: Optional[str] = "XXXX-XXXX-1234"
    is_default: bool = False

class PassengerCreate(PassengerBase):
    pass

class PassengerResponse(PassengerBase):
    id: int
    user_id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Train Schemas
class TrainSearchRequest(BaseModel):
    source: str = Field(..., example="Chennai")
    destination: str = Field(..., example="Madurai")
    date: str = Field(..., example="2026-08-29")
    travel_class: Optional[str] = "3A"
    quota: Optional[str] = "TQ"

class NLPSearchRequest(BaseModel):
    query: str = Field(..., example="I need a Tatkal ticket from Chennai to Bangalore tomorrow.")

class TrainResponse(BaseModel):
    id: int
    number: str
    name: str
    source: str
    source_code: str
    destination: str
    destination_code: str
    departure_time: str
    arrival_time: str
    duration: str
    distance_km: int
    classes_available: List[str]
    availability_status: Dict[str, Any]
    tatkal_available: bool
    tatkal_quota_seats: int
    base_fare: float
    rating: float
    punctuality_score: int
    recommendation_badge: Optional[str] = None
    confirmation_probability: Optional[int] = None
    prediction_explanation: Optional[str] = None

    class Config:
        from_attributes = True

# Waitlist Prediction Schema
class WaitlistPredictRequest(BaseModel):
    train_number: str = Field(..., example="12635")
    travel_class: str = Field(..., example="3A")
    travel_date: str = Field(..., example="2026-08-29")
    quota: str = Field("TQ", example="TQ")
    current_status: Optional[str] = "WL 14"

class WaitlistPredictResponse(BaseModel):
    train_number: str
    train_name: str
    travel_class: str
    travel_date: str
    current_status: str
    confirmation_probability: int
    risk_category: str # "High Chance", "Moderate Chance", "Low Chance"
    explanation: str
    historical_factors: List[str]

# Readiness Score Schema
class ReadinessScoreRequest(BaseModel):
    passengers: List[int] = Field(default_factory=list) # List of passenger IDs
    selected_train_number: Optional[str] = None
    selected_class: Optional[str] = None
    travel_date: Optional[str] = None
    id_proof_uploaded: bool = False
    payment_method_saved: bool = False

class ReadinessScoreResponse(BaseModel):
    score: int
    level: str # "Perfect Readiness", "High Readiness", "Moderate Readiness", "Low Readiness"
    breakdown: Dict[str, int]
    missing_items: List[str]
    recommendations: List[str]

# Booking Schemas
class BookingCreateRequest(BaseModel):
    train_number: str = Field(..., example="12635")
    travel_date: str = Field(..., example="2026-08-29")
    travel_class: str = Field(..., example="3A")
    quota: str = Field("TQ", example="TQ")
    passenger_ids: List[int] = Field(..., min_items=1)
    payment_method: str = Field("UPI Quick Pay", example="UPI Quick Pay")

class SeatDetail(BaseModel):
    passenger_name: str
    age: int
    gender: str
    coach: str
    seat_number: int
    berth_type: str
    status: str

class BookingResponse(BaseModel):
    id: int
    pnr: str
    train_number: str
    train_name: str
    source: str
    destination: str
    travel_date: str
    travel_class: str
    quota: str
    status: str
    total_fare: float
    booking_date: Optional[datetime] = None
    seats: List[SeatDetail]
    passengers: List[Dict[str, Any]]

    class Config:
        from_attributes = True

# Chat Schema
class ChatRequest(BaseModel):
    message: str = Field(..., example="What does GNWL mean in Indian Railways?")

class ChatResponse(BaseModel):
    message: str
    response: str
    intent: str
    suggested_actions: Optional[List[str]] = None
