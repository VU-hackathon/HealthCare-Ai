from fastapi import APIRouter, Depends

from app.ai_tools import check_drug_interactions
from app.auth import get_current_user
from app.models import User
from app.schemas import DrugInteractionRequest, DrugInteractionResponse

router = APIRouter(
    prefix="/drug-interactions",
    tags=["drug-interactions"],
)


@router.post("/check", response_model=DrugInteractionResponse)
def check_interactions(
    data: DrugInteractionRequest,
    current_user: User = Depends(get_current_user),
):
    result = check_drug_interactions(data.medications)

    return DrugInteractionResponse(**result)