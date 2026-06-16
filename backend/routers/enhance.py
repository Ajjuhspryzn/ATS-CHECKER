from fastapi import APIRouter, Depends
from models.requests import AutoCorrectRequest
from models.responses import AutoCorrectResponse
from services.ai_service import get_ai_service, AIProvider
from dependencies import get_current_user

router = APIRouter()

@router.post("/auto-correct", response_model=AutoCorrectResponse)
async def auto_correct(request: AutoCorrectRequest, user: dict = Depends(get_current_user)):
    ai_service = get_ai_service()
    prompt = f"""
    You are an expert resume writer. Review the following resume bullet points.
    Identify grammatical mistakes, weak verbs, passive voice, or lack of quantifiable impact.
    Provide an issue description and a professional, high-level English correction.
    Make sure each correction is highly impactful.
    Return a list of mistakes. For each mistake provide:
    - id (unique integer starting from 1)
    - original (the exact snippet of text with the issue)
    - issue (short description of what is wrong)
    - correction (the rewritten text)
    - type (e.g. 'grammar', 'impact', 'spelling', 'phrasing')
    
    Bullet Points:
    {request.bullet_points}
    """
    
    result = ai_service.generate_json_response(prompt, AutoCorrectResponse)
    return result
