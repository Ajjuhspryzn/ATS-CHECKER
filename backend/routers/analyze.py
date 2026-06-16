from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from models.responses import AnalyzeResumeResponse
from services.ai_service import get_ai_service
from dependencies import get_current_user, supabase
import fitz
from io import BytesIO
import docx
import uuid

router = APIRouter()

@router.post("/analyze-resume", response_model=AnalyzeResumeResponse)
async def analyze_resume(
    file: UploadFile = File(...),
    target_role: str = Form("General"),
    user: dict = Depends(get_current_user)
):
    ai_service = get_ai_service()
    contents = await file.read()
    text = ""
    
    filename = file.filename.lower()
    
    # Supabase Storage and DB Upload
    try:
        file_ext = filename.split(".")[-1]
        unique_filename = f"{uuid.uuid4()}.{file_ext}"
        
        # Upload to Storage
        supabase.storage.from_("resumes").upload(unique_filename, contents)
        file_url = supabase.storage.from_("resumes").get_public_url(unique_filename)
        
        # Save to Database (fails gracefully if table doesn't exist)
        if hasattr(user, "id"):
            supabase.table("resumes").insert({"user_id": user.id, "file_url": file_url, "filename": file.filename}).execute()
    except Exception as e:
        print(f"Warning: Storage or Database upload failed - {e}")

    if filename.endswith(".pdf"):
        try:
            doc = fitz.open(stream=contents, filetype="pdf")
            for page in doc:
                text += page.get_text() + "\n"
        except Exception as e:
            print(f"PyMuPDF error: {e}")
            text = "Error extracting PDF text."
    elif filename.endswith(".docx"):
        try:
            doc = docx.Document(BytesIO(contents))
            text = "\n".join([paragraph.text for paragraph in doc.paragraphs])
        except Exception:
            text = "Error extracting DOCX text."
    else:
        text = contents.decode("utf-8", errors="ignore")
        
    prompt = f"""
    You are an expert ATS (Applicant Tracking System) parser and senior technical recruiter.
    Analyze the following resume. The target role is '{target_role}'.
    
    1. Calculate a realistic ATS score (0-100). Be strict like a real ATS.
    2. Identify missing industry-standard skills for the target role.
    3. Identify formatting issues (e.g., readability, missing contact info).
    4. Identify critical issues (e.g., spelling, bad verbs, lack of metrics).
    5. Provide section-by-section feedback as a dictionary (e.g., {{"experience": "...", "education": "..."}}).
    
    Resume Text:
    {text}
    """
    
    result = ai_service.generate_json_response(prompt, AnalyzeResumeResponse)
    return result
