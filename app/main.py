import os
from typing import Optional
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse, RedirectResponse

from app.database import init_db
from app.routers.recruitment import router as recruitment_router

# Initialize FastAPI App
app = FastAPI(
    title="Virenesis TalentFlow AI Recruitment System",
    description="Autonomous Senior HR Screening, Candidate Evaluation, and Google Meet Scheduling Agent",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routers
app.include_router(recruitment_router)

# Mount static files directory
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATIC_DIR = os.path.join(BASE_DIR, "static")
UPLOAD_DIR = os.path.join(BASE_DIR, "uploads")
os.makedirs(STATIC_DIR, exist_ok=True)
os.makedirs(UPLOAD_DIR, exist_ok=True)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

@app.on_event("startup")
def on_startup():
    """Initialize database tables on application start."""
    init_db()

# ========================================================
# HR Ecosystem Portal & TalentAirflow Routing
# ========================================================

@app.get("/hrportal")
@app.get("/hrportal/")
@app.get("/hr")
@app.get("/portal")
async def serve_hr_portal_home():
    """Serves the central Virenesis HR Ecosystem Portal home page."""
    portal_path = os.path.join(STATIC_DIR, "hrportal.html")
    if os.path.exists(portal_path):
        return FileResponse(portal_path)
    return {"message": "Virenesis HR Ecosystem Portal"}

@app.get("/hrportal/TalentAirflow")
@app.get("/hrportal/talentairflow")
@app.get("/hrportal/talent-airflow")
@app.get("/hrportal/talentairflow/")
@app.get("/admin")
@app.get("/pipeline")
async def serve_talent_airflow_pipeline():
    """Serves the TalentAirflow Autonomous AI Recruitment & Candidate Evaluation Pipeline."""
    admin_path = os.path.join(STATIC_DIR, "admin.html")
    if os.path.exists(admin_path):
        return FileResponse(admin_path)
    return {"message": "TalentAirflow Recruitment Pipeline"}

@app.get("/hrportal/applicationform")
@app.get("/hrportal/applicationform/")
@app.get("/hrportal/applicationform/{unique_id}")
@app.get("/hrportal/applicationform{unique_id}")
@app.get("/apply")
@app.get("/")
async def serve_candidate_application_form(unique_id: Optional[str] = None):
    """
    Serves the clean Candidate Application Form with optional unique tracking ID
    e.g. /hrportal/applicationformVIR-7821 or /hrportal/applicationform/VIR-7821
    """
    index_path = os.path.join(STATIC_DIR, "index.html")
    if os.path.exists(index_path):
        return FileResponse(index_path)
    return {"message": "Virenesis TalentAirflow Candidate Portal"}

@app.get("/hrportal/talentairflow/answer-keys")
@app.get("/hrportal/talentairflow/answers")
@app.get("/hrportal/answer-keys")
@app.get("/hrportal/answers")
async def serve_admin_answer_keys():
    """Serves the Master Assessment Answer Keys & Rationales portal for HR admin review."""
    ak_path = os.path.join(STATIC_DIR, "admin-answer-keys.html")
    if os.path.exists(ak_path):
        return FileResponse(ak_path)
    return {"message": "Admin Assessment Answer Keys"}

@app.get("/hrportal/talentairflow/job-requirements")
@app.get("/hrportal/talentairflow/requirements")
@app.get("/hrportal/talentairflow/qualifications")
@app.get("/hrportal/job-requirements")
@app.get("/hrportal/requirements")
@app.get("/hrportal/qualifications")
async def serve_admin_job_requirements():
    """Serves the Role Requirements & Qualification Criteria portal for HR and Applicants."""
    req_path = os.path.join(STATIC_DIR, "admin-requirements.html")
    if os.path.exists(req_path):
        return FileResponse(req_path)
    return {"message": "Admin Job Requirements & Qualifications"}

@app.get("/assessment")
@app.get("/assessments")
async def serve_assessment_portal():
    """Serves the Assessment Portal and Role-Specific Examination Form."""
    assessment_path = os.path.join(STATIC_DIR, "assessment.html")
    if os.path.exists(assessment_path):
        return FileResponse(assessment_path)
    return {"message": "Virenesis Technical Assessment Portal"}

@app.get("/assessment/{role_slug}")
@app.get("/assess/{role_slug}")
async def serve_role_assessment(role_slug: str):
    """Serves the role-specific assessment form link (e.g. /assessment/data-engineer)."""
    assessment_path = os.path.join(STATIC_DIR, "assessment.html")
    if os.path.exists(assessment_path):
        return FileResponse(assessment_path)
    return {"message": f"Assessment for {role_slug}"}

@app.get("/background-check")
@app.get("/bg-check")
async def serve_background_check():
    """Serves the Candidate Character Reference Form."""
    bg_path = os.path.join(STATIC_DIR, "background-check.html")
    if os.path.exists(bg_path):
        return FileResponse(bg_path)
    return {"message": "Virenesis Background Check Reference Form"}

@app.get("/reference-check")
@app.get("/ref-check")
async def serve_reference_check():
    """Serves the 5-Question Professional Reference Questionnaire."""
    ref_path = os.path.join(STATIC_DIR, "reference-check.html")
    if os.path.exists(ref_path):
        return FileResponse(ref_path)
    return {"message": "Virenesis Professional Reference Questionnaire"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Virenesis TalentFlow AI"}

