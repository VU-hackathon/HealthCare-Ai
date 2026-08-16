from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth import get_current_user
from app.database import get_db
from app.models import HealthProfile, MedicalEntry, User

router = APIRouter(prefix="/prediction", tags=["prediction"])


@router.get("")
def get_prediction(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    profile = (
        db.query(HealthProfile)
        .filter(HealthProfile.user_id == current_user.id)
        .first()
    )

    entries = (
        db.query(MedicalEntry)
        .filter(MedicalEntry.user_id == current_user.id)
        .order_by(MedicalEntry.recorded_at.desc())
        .all()
    )

    risk_points = 0
    warnings = []

    # Basic profile-based assessment
    if profile:
        if profile.age is not None:
            if profile.age >= 60:
                risk_points += 2
                warnings.append("Age-related health risk is elevated.")

        if profile.weight_kg is not None and profile.height_cm is not None:
            height_m = profile.height_cm / 100

            if height_m > 0:
                bmi = profile.weight_kg / (height_m * height_m)

                if bmi < 18.5:
                    risk_points += 1
                    warnings.append("BMI is below the normal range.")
                elif bmi >= 30:
                    risk_points += 2
                    warnings.append("BMI is in the obesity range.")

    # Analyze latest medical entries
    seen_terms = set()
    for entry in entries:
        status = (entry.status or "").lower()
        term = (entry.term or "").strip().lower()

        if status in {"high", "critical", "abnormal"} and term not in seen_terms:
            risk_points += 2
            warnings.append(
                f"{entry.term} is reported as {entry.status}."
            )
            seen_terms.add(term)

    if risk_points >= 5:
        risk_level = "high"
    elif risk_points >= 2:
        risk_level = "moderate"
    else:
        risk_level = "low"

    return {
        "risk_level": risk_level,
        "risk_score": risk_points,
        "warnings": warnings,
        "message": (
            "This is a preliminary health-risk assessment "
            "and is not a medical diagnosis."
        ),
    }