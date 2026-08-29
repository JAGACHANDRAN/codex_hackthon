import json
from typing import List, Optional
from sqlalchemy.orm import Session
from app.models import Train
from app.services.ai_service import ai_service

class TrainService:
    def search_trains(self, db: Session, source: str, destination: str, travel_date: str, travel_class: Optional[str] = "3A", quota: Optional[str] = "TQ") -> List[dict]:
        """
        Searches trains matching source & destination (case-insensitive substring match).
        If exact match has no results, adapts popular express trains for the searched corridor.
        Enriches results with AI recommendation badges and Waitlist probabilities.
        """
        src_clean = (source or "Chennai").strip().lower()
        dst_clean = (destination or "Madurai").strip().lower()

        # Query database
        query = db.query(Train)
        all_trains = query.all()

        results = []
        for t in all_trains:
            # Check station name or station code match
            src_match = (src_clean in t.source.lower()) or (src_clean in t.source_code.lower()) or (t.source.lower() in src_clean)
            dst_match = (dst_clean in t.destination.lower()) or (dst_clean in t.destination_code.lower()) or (t.destination.lower() in dst_clean)

            if src_match and dst_match:
                results.append(t)

        # If no exact route match in pre-seeded DB, adapt top trains for searched corridor
        is_adapted = False
        if not results:
            results = all_trains[:8]
            is_adapted = True

        # Convert to dictionary output with enriched AI insights
        formatted = []
        for t in results:
            classes = json.loads(t.classes_available) if isinstance(t.classes_available, str) else t.classes_available
            availability = json.loads(t.availability_status) if isinstance(t.availability_status, str) else t.availability_status

            selected_cls = travel_class if travel_class in classes else classes[0]
            status_text = availability.get(selected_cls, "AVAILABLE 24")

            # AI WL Prediction for waitlisted trains
            pred_explanation = None
            prob = 90
            if "WL" in status_text:
                pred = ai_service.predict_waitlist_confirmation(
                    train_number=t.number,
                    train_name=t.name,
                    travel_class=selected_cls,
                    current_status=status_text,
                    travel_date=travel_date
                )
                prob = pred["confirmation_probability"]
                pred_explanation = pred["explanation"]
            elif "AVAILABLE" in status_text:
                prob = 98
                pred_explanation = "High availability in Tatkal quota. 98% instant confirmation."
            else:
                prob = 25
                pred_explanation = "Low availability. Consider alternate date or express option."

            display_src = source.title() if is_adapted else t.source
            display_src_code = source[:3].upper() if is_adapted else t.source_code
            display_dst = destination.title() if is_adapted else t.destination
            display_dst_code = destination[:3].upper() if is_adapted else t.destination_code

            formatted.append({
                "id": t.id,
                "number": t.number,
                "name": t.name,
                "source": display_src,
                "source_code": display_src_code,
                "destination": display_dst,
                "destination_code": display_dst_code,
                "departure_time": t.departure_time,
                "arrival_time": t.arrival_time,
                "duration": t.duration,
                "distance_km": t.distance_km,
                "classes_available": classes,
                "availability_status": availability,
                "tatkal_available": t.tatkal_available,
                "tatkal_quota_seats": t.tatkal_quota_seats,
                "base_fare": t.base_fare,
                "rating": t.rating,
                "punctuality_score": t.punctuality_score,
                "recommendation_badge": t.recommendation_badge,
                "confirmation_probability": prob,
                "prediction_explanation": pred_explanation
            })

        # Sort by recommendation priority: "Best Choice" first, then highest confirmation probability
        formatted.sort(key=lambda x: (x["recommendation_badge"] != "Best Choice", -x["confirmation_probability"]))

        return formatted

train_service = TrainService()
