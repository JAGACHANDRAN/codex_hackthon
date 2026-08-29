import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base, SessionLocal
from app.seed import seed_database
from app.routers import trains, passengers, readiness, bookings, chat

# Initialize SQLite database tables
Base.metadata.create_all(bind=engine)

# Run seed script on startup
db = SessionLocal()
try:
    seed_database(db)
finally:
    db.close()

app = FastAPI(
    title="RailSathi AI API",
    description="Smart Tatkal Booking Companion Backend API",
    version="1.0.0"
)

# CORS configuration for React frontend
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(trains.router)
app.include_router(passengers.router)
app.include_router(readiness.router)
app.include_router(bookings.router)
app.include_router(chat.router)

@app.get("/")
def root():
    return {
        "status": "online",
        "app": "RailSathi AI",
        "version": "1.0.0",
        "message": "Welcome to RailSathi AI Backend API. Built for Indian Railway Tatkal booking preparation."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
