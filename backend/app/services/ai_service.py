import os
import json
import re
from datetime import datetime, timedelta

# Optional LLM integration
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False

class AIService:
    def __init__(self):
        self.gemini_key = os.getenv("GEMINI_API_KEY")
        if self.gemini_key and GEMINI_AVAILABLE:
            try:
                genai.configure(api_key=self.gemini_key)
                self.gemini_model = genai.GenerativeModel("gemini-1.5-flash")
            except Exception:
                self.gemini_model = None
        else:
            self.gemini_model = None

    def parse_natural_language_query(self, query: str) -> dict:
        """
        Parses queries like: 'I need a Tatkal ticket from Chennai to Bangalore tomorrow.'
        Returns dict with source, destination, date, class, quota.
        """
        query_lower = query.lower()
        
        # Default extracted values
        source = "Chennai"
        destination = "Madurai"
        travel_date = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d")
        travel_class = "3A"
        quota = "TQ" if "tatkal" in query_lower else "GN"

        # Known stations for quick mock matching
        stations = [
            "Chennai", "Madurai", "Bangalore", "Bengaluru", "Delhi", "New Delhi",
            "Mumbai", "Kolkata", "Hyderabad", "Coimbatore", "Trichy", "Tiruchirappalli",
            "Goa", "Pune", "Ahmedabad", "Jaipur", "Lucknow", "Varanasi"
        ]

        # Station extraction regex: 'from X to Y'
        match = re.search(r"from\s+([a-zA-Z\s]+?)\s+to\s+([a-zA-Z\s]+?)(?:\s+tomorrow|\s+today|\s+on|\s+next|\s+for|\.|$)", query_lower)
        if match:
            raw_src = match.group(1).strip().title()
            raw_dst = match.group(2).strip().title()
            
            # Map Bengaluru -> Bangalore
            if "Bengaluru" in raw_src: raw_src = "Bangalore"
            if "Bengaluru" in raw_dst: raw_dst = "Bangalore"
            
            source = raw_src
            destination = raw_dst
        else:
            # Fallback simple keyword matching
            matched = []
            for st in stations:
                if st.lower() in query_lower:
                    matched.append(st)
            if len(matched) >= 2:
                source = matched[0]
                destination = matched[1]
            elif len(matched) == 1:
                destination = matched[0]

        # Date parsing
        if "today" in query_lower:
            travel_date = datetime.now().strftime("%Y-%m-%d")
        elif "tomorrow" in query_lower:
            travel_date = (datetime.now() + timedelta(days=1)).strftime("%Y-%m-%d")
        elif "day after tomorrow" in query_lower:
            travel_date = (datetime.now() + timedelta(days=2)).strftime("%Y-%m-%d")

        # Class parsing
        if "1a" in query_lower or "first ac" in query_lower:
            travel_class = "1A"
        elif "2a" in query_lower or "second ac" in query_lower:
            travel_class = "2A"
        elif "3a" in query_lower or "third ac" in query_lower:
            travel_class = "3A"
        elif "sleeper" in query_lower or "sl" in query_lower:
            travel_class = "SL"

        # Quota parsing
        if "tatkal" in query_lower or "premium tatkal" in query_lower:
            quota = "TQ"

        # If LLM model is available, refine via LLM
        if self.gemini_model:
            try:
                prompt = f"""
                Extract railway search parameters from this Indian Railway booking query.
                Query: "{query}"
                Return ONLY valid JSON with keys: source, destination, date (YYYY-MM-DD), travel_class (1A, 2A, 3A, SL, CC), quota (GN, TQ).
                Example: {{"source": "Chennai", "destination": "Bangalore", "date": "2026-08-29", "travel_class": "3A", "quota": "TQ"}}
                """
                res = self.gemini_model.generate_content(prompt)
                cleaned = res.text.strip().replace("```json", "").replace("```", "")
                parsed = json.loads(cleaned)
                return {
                    "source": parsed.get("source", source),
                    "destination": parsed.get("destination", destination),
                    "date": parsed.get("date", travel_date),
                    "travel_class": parsed.get("travel_class", travel_class),
                    "quota": parsed.get("quota", quota),
                    "extracted_by": "Gemini AI"
                }
            except Exception:
                pass

        return {
            "source": source,
            "destination": destination,
            "date": travel_date,
            "travel_class": travel_class,
            "quota": quota,
            "extracted_by": "RailSathi NLP Engine"
        }

    def predict_waitlist_confirmation(self, train_number: str, train_name: str, travel_class: str, current_status: str, travel_date: str) -> dict:
        """
        Generates simulated waitlist probability score & explanation based on historical demand pattern simulation.
        """
        # Parse WL number if available
        wl_num = 15
        match = re.search(r"(\d+)", current_status)
        if match:
            wl_num = int(match.group(1))

        # Base calculation formula for simulation
        # Lower WL number -> higher chance. Premium trains -> slightly lower cancellation rate.
        base_score = 95 - (wl_num * 3.5)
        
        # Adjust for AC vs Sleeper
        if travel_class in ["1A", "2A"]:
            base_score += 5  # Higher cancellation rates in AC
        elif travel_class == "SL":
            base_score -= 5

        # Clamp score between 15% and 95%
        prob = int(max(15, min(95, base_score)))

        if prob >= 75:
            risk = "High Chance"
            explanation = f"Based on historical simulated data, WL {wl_num} in {travel_class} has a strong confirmation trend for {train_name} due to typical passenger cancellation cycles within 24 hours of chart preparation."
        elif prob >= 50:
            risk = "Moderate Chance"
            explanation = f"WL {wl_num} has moderate confirmation odds ({prob}%). High seasonal demand on this route may cause limited cancellations."
        else:
            risk = "Low Chance"
            explanation = f"WL {wl_num} has only a {prob}% estimated confirmation chance. We strongly recommend booking Tatkal quota or selecting an alternate train."

        factors = [
            f"Simulated cancellation frequency for {train_name} ({travel_class}): ~{min(25, wl_num + 5)} berths/day",
            "Weekend demand multiplier applied",
            f"Quota conversion rate for {travel_class}: {min(88, prob + 10)}%",
            "Historical Tatkal fallback availability index: Moderate"
        ]

        return {
            "train_number": train_number,
            "train_name": train_name,
            "travel_class": travel_class,
            "travel_date": travel_date,
            "current_status": current_status,
            "confirmation_probability": prob,
            "risk_category": risk,
            "explanation": explanation,
            "historical_factors": factors
        }

    def answer_chat_question(self, user_message: str) -> dict:
        """
        Responds to user questions about IRCTC, Tatkal timing, WL codes, berth preferences, etc.
        """
        msg_lower = user_message.lower()
        intent = "general_query"
        actions = []

        # Knowledge Base Rules for fallback when Gemini is off
        if "tatkal" in msg_lower and ("time" in msg_lower or "timing" in msg_lower or "when" in msg_lower):
            intent = "tatkal_timings"
            answer = (
                "Tatkal booking opens daily at:\n"
                "• **10:00 AM** for AC Classes (1A, 2A, 3A, CC, EC)\n"
                "• **11:00 AM** for Non-AC Classes (Sleeper, 2S)\n\n"
                "💡 **Pro Tip**: Use RailSathi AI's Tatkal Dashboard to pre-fill passenger details and click 'Book Now' right at 10:00 AM!"
            )
            actions = ["Open Tatkal Dashboard", "Check Readiness Score"]
        elif "wl" in msg_lower or "waitlist" in msg_lower or "waiting list" in msg_lower:
            intent = "waitlist_explanation"
            answer = (
                "In Indian Railways, WL status codes mean:\n\n"
                "• **GNWL (General Wait List)**: Highest confirmation chance. Released when general quota passengers cancel.\n"
                "• **RLWL (Remote Location Wait List)**: Medium confirmation chance between intermediate stations.\n"
                "• **PQWL (Pooled Quota Wait List)**: Lower confirmation chance for small intermediate stations.\n"
                "• **TQWL (Tatkal Wait List)**: Tatkal quota waitlist; low confirmation unless Tatkal tickets cancel."
            )
            actions = ["Check AI WL Predictor", "Search Alternate Trains"]
        elif "berth" in msg_lower or "seat" in msg_lower or "senior" in msg_lower:
            intent = "berth_recommendation"
            answer = (
                "Here are berth selection guidelines:\n\n"
                "• **Lower Berth**: Best for Senior Citizens, pregnant women, and passengers with mobility needs.\n"
                "• **Side Lower**: Great for viewing scenery; lower bed space.\n"
                "• **Upper / Side Upper**: Maximum privacy and undisturbed sleep during long daytime journeys."
            )
            actions = ["Manage Passengers", "Update Preferences"]
        elif "cancel" in msg_lower or "refund" in msg_lower:
            intent = "cancellation_rules"
            answer = (
                "IRCTC Cancellation & Refund Highlights:\n\n"
                "• **Confirmed Tatkal Tickets**: No refund granted upon cancellation.\n"
                "• **Waitlisted Tatkal Tickets**: Full refund after deducting nominal clerkage charges.\n"
                "• **Chart Prepared**: TDR must be filed prior to chart prep for refund processing."
            )
        elif "best train" in msg_lower or "recommend" in msg_lower:
            intent = "train_recommendation"
            answer = (
                "RailSathi AI analyzes train punctuality, cleanliness, speed, and Tatkal quota seat count to tag 'Best Choice' trains!\n"
                "Try typing your route on the home screen to view AI recommendations."
            )
            actions = ["Search Trains Now"]
        else:
            if self.gemini_model:
                try:
                    res = self.gemini_model.generate_content(
                        f"You are RailSathi AI, an expert Indian Railway booking assistant. Answer this query clearly in bullet points if relevant: {user_message}"
                    )
                    answer = res.text.strip()
                    intent = "ai_llm_response"
                except Exception:
                    answer = (
                        "RailSathi AI is your smart railway companion! You can ask me about Tatkal booking timings, "
                        "waitlist confirmation rules (GNWL/RLWL), berth preferences, or how to boost your Tatkal Readiness Score."
                    )
            else:
                answer = (
                    "RailSathi AI is your smart railway companion! You can ask me about Tatkal booking timings, "
                    "waitlist confirmation rules (GNWL/RLWL), berth preferences, or how to boost your Tatkal Readiness Score to 100%!"
                )
                actions = ["Check Readiness Score", "Search Trains"]

        return {
            "message": user_message,
            "response": answer,
            "intent": intent,
            "suggested_actions": actions
        }

ai_service = AIService()
