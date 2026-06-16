from fastapi import APIRouter, Depends
from pydantic import BaseModel
from services.ai_service import get_ai_service
from dependencies import get_current_user

router = APIRouter()

class CareerRequest(BaseModel):
    resume_text: str
    target_role: str

class SkillSuggestion(BaseModel):
    skill: str
    importance: str
    learning_resource: str

class CareerResponse(BaseModel):
    current_level: str
    recommended_roles: list[str]
    missing_critical_skills: list[SkillSuggestion]
    next_steps: list[str]

@router.post("/career-recommendations", response_model=CareerResponse)
async def career_recommendations(request: CareerRequest, user: dict = Depends(get_current_user)):
    ai_service = get_ai_service()
    prompt = f"""
    You are an expert Career Coach and Technical Recruiter.
    Analyze the following resume for someone targeting a '{request.target_role}' role.
    
    Resume Text:
    {request.resume_text}
    
    Based on the resume:
    1. Determine their current career level (e.g., Junior, Mid-Level, Senior).
    2. Suggest 2-3 closely related or advanced roles they could pivot to or aim for next.
    3. Identify critical missing skills for the '{request.target_role}' role. For each skill, explain its importance and suggest a general learning resource type (e.g., 'AWS Certified Solutions Architect course').
    4. Provide 3 actionable next steps to advance their career.
    """
    
    result = ai_service.generate_json_response(prompt, CareerResponse)
    return result
