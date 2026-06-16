from pydantic import BaseModel
from typing import List, Dict

class AnalyzeResumeResponse(BaseModel):
    score: int
    missing_skills: list
    formatting_issues: list
    critical_issues: list
    section_feedback: dict

class JobMatchResponse(BaseModel):
    match_percentage: int
    matched_skills: list
    missing_skills: list
    suggestions: list

class CorrectionItem(BaseModel):
    id: int
    original: str
    issue: str
    correction: str
    type: str

class AutoCorrectResponse(BaseModel):
    mistakes: list
