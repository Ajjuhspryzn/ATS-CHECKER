from pydantic import BaseModel

class AnalyzeResumeRequest(BaseModel):
    resume_text: str
    target_role: str = "General"

class JobMatchRequest(BaseModel):
    resume_text: str
    job_description: str

class AutoCorrectRequest(BaseModel):
    bullet_points: str
