from fastapi import APIRouter, Depends
from pydantic import BaseModel
from services.ai_service import get_ai_service
from dependencies import get_current_user

router = APIRouter()

class RewriteRequest(BaseModel):
    original_text: str
    section_type: str # e.g., 'experience', 'summary', 'education'

class RewriteResponse(BaseModel):
    rewritten_text: str
    improvements: list[str]

@router.post("/rewrite-section", response_model=RewriteResponse)
async def rewrite_section(request: RewriteRequest, user: dict = Depends(get_current_user)):
    ai_service = get_ai_service()
    prompt = f"""
    You are an expert executive resume writer. The user wants to rewrite a specific section of their resume.
    
    Section Type: {request.section_type}
    Original Text:
    {request.original_text}
    
    Instructions:
    1. Rewrite the text to be highly impactful, using strong action verbs and quantifying results where implied.
    2. Ensure it sounds professional, concise, and tailored for ATS systems.
    3. List 2-3 specific improvements made during the rewrite.
    
    Return the rewritten text and the list of improvements.
    """
    
    result = ai_service.generate_json_response(prompt, RewriteResponse)
    return result

class RewriteForJDRequest(BaseModel):
    resume_text: str
    job_description: str

class RewriteForJDResponse(BaseModel):
    rewritten_resume: str
    key_changes: list[str]

@router.post("/rewrite-for-jd", response_model=RewriteForJDResponse)
async def rewrite_for_jd(request: RewriteForJDRequest, user: dict = Depends(get_current_user)):
    ai_service = get_ai_service()
    prompt = f"""
    You are an expert executive resume writer and ATS optimization specialist.
    The user wants to completely rewrite their resume to perfectly match the following Job Description.
    
    Job Description:
    {request.job_description}
    
    Original Resume:
    {request.resume_text}
    
    Instructions:
    1. Rewrite the entire resume to highly align with the job description.
    2. Naturally integrate as many missing keywords and hard skills from the JD as possible without lying.
    3. Ensure it is formatted cleanly (as text) and uses strong action verbs.
    4. Provide a list of the 3-5 most significant changes you made to tailor it to this JD.
    
    Return the rewritten resume text and the list of key changes.
    """
    
    result = ai_service.generate_json_response(prompt, RewriteForJDResponse)
    return result
