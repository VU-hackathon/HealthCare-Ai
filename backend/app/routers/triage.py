import re

from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.ai_tools import _gemini_chat

router = APIRouter(prefix="/triage", tags=["triage"])


class TriageRequest(BaseModel):
    symptoms: str = Field(min_length=3, max_length=5000)
    age: int | None = Field(default=None, ge=0, le=120)
    sex: str | None = Field(default=None, max_length=30)
    duration: str | None = Field(default=None, max_length=200)


class TriageResponse(BaseModel):
    urgency_level: str
    risk_summary: str
    warning_signs: list[str]
    recommended_action: str
    disclaimer: str


EMERGENCY_RULES = [
    (r"\b(severe|crushing|pressure|tightness)\b.{0,80}\b(chest pain|chest pressure|chest tightness)\b",
     "Severe chest pain or pressure"),
    (r"\b(chest pain|chest pressure|chest tightness)\b.{0,80}\b(shortness of breath|difficulty breathing|can't breathe|cannot breathe)\b",
     "Chest symptoms with difficulty breathing"),
    (r"\b(shortness of breath|difficulty breathing|can't breathe|cannot breathe)\b",
     "Severe difficulty breathing"),
    (r"\b(unconscious|passed out|fainted|loss of consciousness|unresponsive)\b",
     "Loss of consciousness or unresponsiveness"),
    (r"\b(face droop|facial droop|slurred speech|can't speak|cannot speak|one[- ]sided weakness)\b",
     "Possible stroke warning sign"),
    (r"\b(uncontrolled bleeding|heavy bleeding|bleeding won't stop|bleeding will not stop)\b",
     "Severe or uncontrolled bleeding"),
    (r"\b(anaphylaxis|anaphylactic|throat swelling|tongue swelling|severe allergic reaction)\b",
     "Possible severe allergic reaction"),
    (r"\b(seizure|convulsion)\b",
     "Seizure or convulsion"),
]


def detect_emergency_signs(symptoms: str) -> list[str]:
    text = re.sub(r"\s+", " ", symptoms.lower()).strip()
    found = []

    for pattern, label in EMERGENCY_RULES:
        if re.search(pattern, text, re.IGNORECASE):
            if label not in found:
                found.append(label)

    return found


def gemini_triage(request: TriageRequest) -> dict[str, str] | None:
    prompt = f"""
You are a cautious healthcare triage assistant.

You are NOT diagnosing the user.

User information:
Symptoms: {request.symptoms}
Age: {request.age}
Sex: {request.sex}
Duration: {request.duration}

Return exactly these three lines:

LEVEL: EMERGENCY|URGENT|NON_URGENT|SELF_CARE
SUMMARY: short cautious risk summary
ACTION: short recommended action

Rules:
- Never diagnose a disease.
- Never claim certainty.
- If symptoms may be life-threatening, recommend immediate medical evaluation.
- Keep the response concise.
"""

    content = _gemini_chat(prompt, max_tokens=300)

    if not content:
        return None

    result = {}

    for line in content.splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            result[key.strip().upper()] = value.strip()

    level = result.get("LEVEL", "").upper()

    if level not in {"EMERGENCY", "URGENT", "NON_URGENT", "SELF_CARE"}:
        return None

    return {
        "level": level,
        "summary": result.get(
            "SUMMARY",
            "The symptoms should be evaluated based on their severity and duration.",
        ),
        "action": result.get(
            "ACTION",
            "Consider contacting a healthcare professional.",
        ),
    }


@router.post("/analyze", response_model=TriageResponse)
def analyze_triage(request: TriageRequest):
    warning_signs = detect_emergency_signs(request.symptoms)

    # Safety override: obvious emergency signs cannot be downgraded by AI.
    if warning_signs:
        return TriageResponse(
            urgency_level="EMERGENCY",
            risk_summary=(
                "The symptoms include warning signs that may require "
                "immediate medical evaluation."
            ),
            warning_signs=warning_signs,
            recommended_action=(
                "Seek immediate medical care or contact your local "
                "emergency medical service."
            ),
            disclaimer=(
                "HealthOS provides informational triage only and "
                "does not diagnose medical conditions."
            ),
        )

    ai_result = gemini_triage(request)

    if ai_result:
        return TriageResponse(
            urgency_level=ai_result["level"],
            risk_summary=ai_result["summary"],
            warning_signs=[],
            recommended_action=ai_result["action"],
            disclaimer=(
                "HealthOS provides informational triage only and "
                "does not diagnose medical conditions."
            ),
        )

    return TriageResponse(
        urgency_level="NON_URGENT",
        risk_summary="No immediate emergency warning sign was detected.",
        warning_signs=[],
        recommended_action=(
            "Monitor your symptoms and seek medical advice if they "
            "persist, worsen, or cause concern."
        ),
        disclaimer=(
            "HealthOS provides informational triage only and "
            "does not diagnose medical conditions."
        ),
    )