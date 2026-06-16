from fastapi import APIRouter, Depends
from models.requests import JobMatchRequest
from models.responses import JobMatchResponse
from services.ai_service import get_ai_service, AIProvider
from dependencies import get_current_user

router = APIRouter()

@router.post("/job-match", response_model=JobMatchResponse)
async def job_match(request: JobMatchRequest, user: dict = Depends(get_current_user)):
    ai_service = get_ai_service()
    prompt = f"""
    You are an expert technical recruiter matching a resume to a job description.
    
    Job Description:
    {request.job_description}
    
    Resume Text:
    {request.resume_text}
    
    Analyze the match:
    1. Calculate a match percentage (0-100) based on strict keyword and requirement matching.
    2. Extract the exact matched skills that appear in both.
    3. Extract the missing skills that are in the JD but missing from the resume.
    4. Provide actionable suggestions to improve the resume for this specific JD.
    """
    
    result = ai_service.generate_json_response(prompt, JobMatchResponse)
    return result
