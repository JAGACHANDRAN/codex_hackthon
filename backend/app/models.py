from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.sql import func
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, default="Passenger")
    email = Column(String(120), unique=True, index=True, nullable=False, default="user@railsathi.ai")
    phone = Column(String(20), nullable=True, default="+91 9876543210")
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Passenger(Base):
    __tablename__ = "passengers"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, default=1)
    name = Column(String(100), nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String(10), nullable=False) # Male, Female, Other
    berth_preference = Column(String(30), nullable=False, default="No Preference") # Lower, Middle, Upper, Side Lower, Side Upper
    id_type = Column(String(50), nullable=True, default="Aadhaar Card")
    id_number_masked = Column(String(50), nullable=True, default="XXXX-XXXX-1234")
    is_default = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Train(Base):
    __tablename__ = "trains"

    id = Column(Integer, primary_key=True, index=True)
    number = Column(String(10), unique=True, index=True, nullable=False)
    name = Column(String(100), nullable=False)
    source = Column(String(100), nullable=False, index=True)
    source_code = Column(String(10), nullable=False)
    destination = Column(String(100), nullable=False, index=True)
    destination_code = Column(String(10), nullable=False)
    departure_time = Column(String(10), nullable=False)
    arrival_time = Column(String(10), nullable=False)
    duration = Column(String(20), nullable=False)
    distance_km = Column(Integer, nullable=False, default=500)
    classes_available = Column(Text, nullable=False) # JSON array like ["1A", "2A", "3A", "SL"]
    availability_status = Column(Text, nullable=False) # JSON dict of status per class
    tatkal_available = Column(Boolean, default=True)
    tatkal_quota_seats = Column(Integer, default=40)
    base_fare = Column(Float, nullable=False, default=450.0)
    rating = Column(Float, default=4.5)
    punctuality_score = Column(Integer, default=90)
    recommendation_badge = Column(String(50), nullable=True) # "Best Choice", "Fastest", "Highest Tatkal Seats", "Budget Choice"

class TrainSearch(Base):
    __tablename__ = "train_searches"

    id = Column(Integer, primary_key=True, index=True)
    source = Column(String(100), nullable=False)
    destination = Column(String(100), nullable=False)
    travel_date = Column(String(20), nullable=False)
    query_raw = Column(Text, nullable=True)
    parsed_json = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Booking(Base):
    __tablename__ = "bookings"

    id = Column(Integer, primary_key=True, index=True)
    pnr = Column(String(15), unique=True, index=True, nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, default=1)
    train_number = Column(String(10), nullable=False)
    train_name = Column(String(100), nullable=False)
    source = Column(String(100), nullable=False)
    destination = Column(String(100), nullable=False)
    travel_date = Column(String(20), nullable=False)
    travel_class = Column(String(10), nullable=False)
    quota = Column(String(10), nullable=False, default="TQ") # TQ = Tatkal Quota
    status = Column(String(30), nullable=False, default="CONFIRMED")
    total_fare = Column(Float, nullable=False)
    booking_date = Column(DateTime(timezone=True), server_default=func.now())
    seat_details = Column(Text, nullable=False) # JSON array of {passenger_name, coach, seat, berth_type}
    passenger_data = Column(Text, nullable=False) # JSON dump of passengers

class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, default=1)
    message = Column(Text, nullable=False)
    response = Column(Text, nullable=False)
    intent = Column(String(50), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
