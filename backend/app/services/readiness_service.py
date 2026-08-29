from typing import List, Optional
from app.schemas import ReadinessScoreResponse

class ReadinessService:
    def calculate_readiness_score(
        self,
        passenger_count: int,
        selected_train: Optional[str] = None,
        selected_class: Optional[str] = None,
        travel_date: Optional[str] = None,
        id_proof_uploaded: bool = False,
        payment_method_saved: bool = False
    ) -> ReadinessScoreResponse:
        """
        Calculates a 0-100 Tatkal Readiness Score based on prep criteria.
        Max score breakdown:
        - Passenger details added (min 1 passenger): 25 pts
        - Selected train chosen: 20 pts
        - Travel date & class specified: 20 pts
        - ID Proof verified/uploaded (mock): 15 pts
        - Quick Payment method saved (mock): 20 pts
        """
        score = 0
        breakdown = {
            "passenger_info": 0,
            "train_selected": 0,
            "journey_details": 0,
            "id_verification": 0,
            "payment_setup": 0
        }
        missing_items = []
        recommendations = []

        # Passenger criteria
        if passenger_count > 0:
            breakdown["passenger_info"] = 25
            score += 25
        else:
            missing_items.append("No passengers added to active booking profile")
            recommendations.append("Add at least 1 passenger with name, age, and berth preference.")

        # Train criteria
        if selected_train:
            breakdown["train_selected"] = 20
            score += 20
        else:
            missing_items.append("Target train not selected")
            recommendations.append("Select your primary preferred train to lock Tatkal quota.")

        # Journey details
        if travel_date and selected_class:
            breakdown["journey_details"] = 20
            score += 20
        else:
            missing_items.append("Travel date or Class preference missing")
            recommendations.append("Specify travel date and travel class (e.g., 3A or SL).")

        # ID proof
        if id_proof_uploaded:
            breakdown["id_verification"] = 15
            score += 15
        else:
            missing_items.append("Mock Government ID proof not verified")
            recommendations.append("Confirm your Aadhaar/PAN mock verification step.")

        # Payment setup
        if payment_method_saved:
            breakdown["payment_setup"] = 20
            score += 20
        else:
            missing_items.append("Quick Payment auto-pay method not selected")
            recommendations.append("Save a default mock UPI ID or Card for fast 1-click checkout.")

        # Categorize readiness level
        if score >= 90:
            level = "Perfect Readiness"
        elif score >= 70:
            level = "High Readiness"
        elif score >= 45:
            level = "Moderate Readiness"
        else:
            level = "Low Readiness"

        return ReadinessScoreResponse(
            score=score,
            level=level,
            breakdown=breakdown,
            missing_items=missing_items,
            recommendations=recommendations
        )

readiness_service = ReadinessService()
