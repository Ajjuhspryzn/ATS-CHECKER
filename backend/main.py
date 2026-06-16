from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import analyze, match, enhance, rewrite, career
import uvicorn
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="ResumeIQ AI Backend API", version="1.0.0")

# Configure CORS
frontend_url = os.getenv("FRONTEND_URL")
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]
if frontend_url:
    origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze.router, prefix="/api", tags=["Analysis"])
app.include_router(match.router, prefix="/api", tags=["Job Match"])
app.include_router(enhance.router, prefix="/api", tags=["Enhance"])
app.include_router(rewrite.router, prefix="/api", tags=["Rewrite"])
app.include_router(career.router, prefix="/api", tags=["Career"])

@app.get("/")
def read_root():
    return {"status": "ok", "message": "ResumeIQ API is running."}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
