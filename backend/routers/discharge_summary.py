from fastapi import APIRouter, HTTPException
from typing import List
from ..models import GenerateRequest, DischargeSummaryResponse
from ..services.openai_service import openai_service
from ..config import settings

router = APIRouter()

@router.post("/generate-discharge-summary", response_model=DischargeSummaryResponse)
async def generate_discharge_summary(request: GenerateRequest):
    try:
        if not settings.openai_api_key:
            raise HTTPException(
                status_code=500,
                detail="OpenAI API key not configured"
            )
        
        result = await openai_service.generate_discharge_summary(
            medical_input=request.medical_input,
            model=request.model
        )
        
        return result
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error generating discharge summary: {str(e)}"
        )

@router.get("/models")
async def get_available_models():
    return {
        "models": settings.allowed_models,
        "default": settings.default_model
    }