# 🚆 RailSathi AI – Smart Tatkal Booking Companion

> **Production-Quality Hackathon Prototype**  
> *AI-Assisted Railway Search • Waitlist Probability Prediction • Auto-Fill Passenger Profiles • Tatkal Readiness Scoring (0-100) • 1-Click Rush Simulation • E-Ticket PDF Exporter*

---

## 📌 Important Disclaimer
> [!IMPORTANT]
> **RailSathi AI is NOT an official IRCTC or Indian Railways product.**  
> It is an educational hackathon prototype built to demonstrate AI-assisted UI/UX improvements for railway booking preparation. All train availability, PNR allocations, payments, and prediction scores use **mock data and simulated engine logic**. No real government or payment gateway integrations are performed.

---

## 🚀 Project Summary (< 250 words)

Every morning at 10:00 AM and 11:00 AM, millions of Indian railway passengers face the intense stress of IRCTC Tatkal booking. Users struggle with multi-screen navigation, rapid form filling, confusing waitlist codes (GNWL/RLWL/PQWL), and unpredictable confirmation odds.

**RailSathi AI** reimagines Tatkal preparation by providing an AI-driven, zero-friction pre-booking companion. It introduces:
1. **Natural Language & Voice Search**: Enables passengers to type or speak natural queries like *"I need a Tatkal ticket from Chennai to Bangalore tomorrow"* for instant NLP parameter extraction.
2. **AI Waitlist Predictor**: Computes simulated confirmation probabilities (0-98%) based on historical cancellation trends.
3. **Tatkal Readiness Score (0-100)**: Evaluates pre-booking completeness (auto-fill passenger profiles, verified mock ID, saved quick-pay) to eliminate fast-finger friction.
4. **1-Click Rush Mode & Live Countdown**: A dedicated command center featuring real-time countdown clocks and instant simulated seat allocation.
5. **Digital Ticket PDF Exporter**: Instant 10-digit PNR generation with downloadable formatted E-tickets via `jsPDF`.
6. **Embedded AI Travel Advisor**: Context-aware railway assistant answering Tatkal rules, berth recommendations, and cancellation policies.

---

## 🏗️ Architecture Diagram (Mermaid)

```mermaid
graph TD
    subgraph Client ["Frontend (React 19 + Vite + Tailwind CSS)"]
        Landing["Landing Page / NLP & Voice Search"]
        Search["Train Recommendations & AI WL Badges"]
        PassMgr["Passenger Profile Manager (CRUD)"]
        Readiness["Tatkal Readiness Score (0-100)"]
        RushMode["Tatkal Rush Dashboard & Countdown"]
        SimEngine["Booking Simulation Engine"]
        ETicket["Digital E-Ticket & PDF Exporter (jsPDF)"]
        AIChat["AI Travel Assistant Chat Widget"]
    end

    subgraph Server ["Backend (FastAPI + SQLAlchemy)"]
        RouterTrains["/api/search-trains & /api/nlp-search"]
        RouterPredict["/api/waitlist-prediction"]
        RouterPass["/api/passengers (CRUD)"]
        RouterReadiness["/api/readiness-score"]
        RouterBookings["/api/book-ticket & /api/bookings"]
        RouterChat["/api/chat"]
    end

    subgraph AI ["AI Engine"]
        NLPParser["NLP Query Parser (Gemini API / Rule Fallback)"]
        WLPredictor["Historical Demand & WL Probability Algorithm"]
        RailwayLLM["Railway Knowledge Q&A Engine"]
    end

    subgraph Data ["Database"]
        SQLite[("SQLite DB (railsathi.db)\n- 30+ Trains\n- 50+ Bookings\n- Passengers\n- Searches & Logs")]
    end

    Landing --> RouterTrains
    Search --> RouterPredict
    PassMgr --> RouterPass
    Readiness --> RouterReadiness
    RushMode --> RouterBookings
    SimEngine --> RouterBookings
    ETicket --> RouterBookings
    AIChat --> RouterChat

    RouterTrains --> NLPParser
    RouterPredict --> WLPredictor
    RouterChat --> RailwayLLM

    RouterPass --> SQLite
    RouterBookings --> SQLite
    RouterTrains --> SQLite
```

---

## 📊 Database ER Diagram (Mermaid)

```mermaid
erDiagram
    USERS ||--o{ PASSENGERS : owns
    USERS ||--o{ BOOKINGS : places
    USERS ||--o{ CHAT_HISTORY : asks

    USERS {
        int id PK
        string name
        string email
        string phone
        datetime created_at
    }

    PASSENGERS {
        int id PK
        int user_id FK
        string name
        int age
        string gender
        string berth_preference
        string id_type
        string id_number_masked
        boolean is_default
        datetime created_at
    }

    TRAINS {
        int id PK
        string number UK
        string name
        string source
        string source_code
        string destination
        string destination_code
        string departure_time
        string arrival_time
        string duration
        int distance_km
        string classes_available
        string availability_status
        boolean tatkal_available
        int tatkal_quota_seats
        float base_fare
        float rating
        int punctuality_score
        string recommendation_badge
    }

    TRAIN_SEARCHES {
        int id PK
        string source
        string destination
        string travel_date
        string query_raw
        string parsed_json
        datetime created_at
    }

    BOOKINGS {
        int id PK
        string pnr UK
        int user_id FK
        string train_number
        string train_name
        string source
        string destination
        string travel_date
        string travel_class
        string quota
        string status
        float total_fare
        datetime booking_date
        string seat_details
        string passenger_data
    }

    CHAT_HISTORY {
        int id PK
        int user_id FK
        string message
        string response
        string intent
        datetime created_at
    }
```

---

## 🎬 2-Minute Demo Script

| Time | Scene & Action | Key Narration / Script |
| :--- | :--- | :--- |
| **0:00 - 0:20** | **Landing & Voice Search** <br> Show modern dark glassmorphism hero banner. Type or click Voice Search: *"I need a Tatkal ticket from Chennai to Bangalore tomorrow."* | *"Every morning at 10 AM, millions struggle with Tatkal booking. Meet RailSathi AI. Watch how our AI parses natural queries instantly into station codes, dates, and Tatkal quota."* |
| **0:20 - 0:45** | **Train Recommendations & AI WL Predictor** <br> Point to 'Best Choice' badge, 85% confirmation chance pill, and 'Why this score?' rationale drawer. | *"RailSathi AI ranks trains by punctuality and quota seats, tagging 'Best Choice' options. For waitlisted trains, our AI algorithm predicts confirmation probability with historical cancellation insights."* |
| **0:45 - 1:10** | **Passenger Profiles & Readiness Score** <br> Open Passenger Manager (show SQLite CRUD), navigate to Readiness Page (score 92/100). | *"Speed is everything. Passenger profiles are saved in SQLite so you never re-type names or berth preferences. Our Tatkal Readiness Score provides a 0-100 rating ensuring everything is prepped."* |
| **1:10 - 1:40** | **Tatkal Rush Mode & 1-Click Booking** <br> Navigate to Tatkal Dashboard, click 'Simulate 10:00 AM Rush Mode'. Watch 4-step pipeline allocate seats B2-24, generate PNR 4589218. | *"At 10 AM, switch to Tatkal Command Center. Click 'Book Now' for a sub-30 second simulated booking. Notice real-time coach assignment and instant 10-digit PNR generation."* |
| **1:40 - 2:00** | **Digital Ticket, PDF Export & AI Chat** <br> Display E-Ticket with QR code, click 'Download PDF'. Open slide-over AI Chat widget and ask *"What does GNWL mean?"*. | *"Generate a clean digital ticket, export as PDF with jsPDF, or consult our embedded AI assistant for railway queries. RailSathi AI makes Tatkal stress-free."* |

---

## ⚖️ Judge Explanation Section

### 1. Problem
Indian Railway Tatkal tickets sell out within 30-60 seconds. Passengers face severe anxiety due to manual form filling, sluggish page loads, lack of clarity on waitlist confirmation odds, and fragmented information across multiple screens.

### 2. Solution
RailSathi AI shifts Tatkal from a **reactive scramble** into a **structured pre-booking preparation workflow**. By consolidating NLP search, profile auto-fill, readiness scoring, and instant 1-click booking simulation into a single command center, users complete bookings in seconds.

### 3. AI Usage
- **Natural Language Parsing**: Gemini API / Rule-based NLP extracts origin, destination, date, class, and quota from unstructured text or speech.
- **Waitlist Probability Predictor**: Evaluates historical simulated cancellation rates, class factor (AC vs SL), and quota conversion indices to provide transparent confirmation odds (e.g., 85%).
- **AI Travel Advisor**: Answers queries regarding GNWL vs RLWL, senior citizen berth selection, Tatkal timings, and cancellation refund rules.

### 4. Mock Components & Safety
- **No Real Payments / IRCTC APIs**: Fully simulated booking pipeline generating 10-digit mock PNRs and seat assignments (e.g. B2-45).
- **Offline Resilient**: Built with fallback AI models allowing 100% feature demonstration offline or without API keys.

### 5. Scalability & Future Roadmap
- **Microservices Ready**: FastAPI backend cleanly separates router logic, database models, and service layers.
- **Safe production discovery**: Any future deployment would require explicit partnerships, consent-based data handling, a security review, accessibility testing, and authorised integration channels. This prototype does not access IRCTC, CAPTCHAs, OTPs, payments, or restricted railway data.
- **Low-connectivity support**: Cache prepared passenger profiles locally with consent and make non-sensitive planning screens resilient on slow networks.

---

## ⚙️ Local Setup Instructions

### Prerequisites
- Node.js v18+ and npm
- Python 3.10+ and pip

### 1. Backend Setup (FastAPI)
```bash
cd backend
python -m pip install -r requirements.txt
python main.py
```
*Backend server starts at `http://localhost:8000`. Interactive API Swagger docs available at `http://localhost:8000/docs`.*

### 2. Frontend Setup (React 19 + Vite)
```bash
cd frontend
npm install
npm run dev
```
*Frontend dev server starts at `http://localhost:5173`.*

---

## 🔑 Environment Variables Configuration

Create a `.env` file in the `backend/` directory (optional for LLM enhancement):
```env
# Optional: OpenAI or Gemini API Key for LLM Chat & NLP Search
GEMINI_API_KEY=your_gemini_api_key_here
# DATABASE_URL=sqlite:///./railsathi.db
```

---

## 🚀 Production Deployment Guide

### Deploying Frontend to Vercel
1. Push repository to GitHub.
2. Log into Vercel and click **Add New Project**.
3. Select the `frontend` folder as the Root Directory.
4. Set Build Command: `npm run build` and Output Directory: `dist`.
5. Add Environment Variable: `VITE_API_URL=https://railsathi-backend.onrender.com/api`.
6. Click **Deploy**.

### Deploying Backend to Render
1. Create a new **Web Service** on Render connected to your repository.
2. Set Root Directory to `backend`.
3. Environment: `Python 3`.
4. Build Command: `pip install -r requirements.txt`.
5. Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`.
6. Add environment variables if using external Gemini/OpenAI keys.

---

## 🌟 Future Improvements
- **OCR Captcha Auto-Solver**: AI assistant to solve captcha images during Tatkal login.
- **Multi-lingual Support**: Hindi, Tamil, Telugu, and Bengali voice search support.
- **WhatsApp Notification Integration**: PNR confirmation status alerts sent straight to WhatsApp.
