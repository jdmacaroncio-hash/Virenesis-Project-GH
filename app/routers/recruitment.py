import os
import csv
import io
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Response, BackgroundTasks
from pydantic import BaseModel
from typing import Optional, List, Dict, Any

from app.parsers.resume_parser import extract_resume_text
from app.agent.screening_agent import screening_agent
from app.database import (
    save_candidate_evaluation,
    get_all_candidates,
    get_candidate_by_id,
    update_candidate_interview_status,
    get_setting,
    set_setting,
    save_assessment_submission,
    get_all_assessments,
    verify_assessment_access,
    save_background_check,
    save_reference_feedback,
    get_all_background_checks,
    get_candidate_dossier,
    update_candidate_final_decision
)
from app.assessments.assessment_data import (
    ASSESSMENT_DATA,
    get_assessment_by_slug,
    grade_assessment
)
from app.config import JOB_REQUIREMENTS
from app.services.google_sheets_service import (
    sync_candidate_to_sheets,
    sync_all_candidates_to_sheets,
    get_configured_webhook_url,
    is_auto_sync_enabled,
    GOOGLE_APPS_SCRIPT_TEMPLATE
)
from app.services.n8n_service import (
    sync_candidate_to_n8n,
    sync_assessment_to_n8n,
    sync_interview_status_to_n8n,
    sync_assessment_result_to_n8n,
    sync_background_check_to_n8n,
    get_configured_n8n_webhook_url,
    get_configured_n8n_interview_webhook_url,
    get_configured_n8n_assessment_webhook_url,
    get_configured_n8n_bgcheck_webhook_url,
    is_n8n_sync_enabled,
    set_all_n8n_webhook_settings
)

router = APIRouter(prefix="/api", tags=["recruitment"])

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

class SheetSettingsPayload(BaseModel):
    webhook_url: str

class AutoSyncTogglePayload(BaseModel):
    enabled: bool

class N8nSettingsPayload(BaseModel):
    webhook_url: Optional[str] = ""
    interview_webhook_url: Optional[str] = None
    assessment_webhook_url: Optional[str] = None
    bgcheck_webhook_url: Optional[str] = None
    enabled: Optional[bool] = None

class ReferenceItem(BaseModel):
    ref_number: Optional[int] = 1
    name: str
    relationship: str
    company: str
    email: str
    phone: str

class BackgroundCheckSubmitPayload(BaseModel):
    candidate_id: Optional[int] = None
    candidate_name: str
    candidate_email: str
    candidate_position: str
    candidate_phone: str
    references: List[ReferenceItem]

class ReferenceCheckSubmitPayload(BaseModel):
    candidate_id: Optional[int] = None
    candidate_name: str
    reference_name: str
    relationship: str
    answers: Dict[str, Any]
    additional_comments: Optional[str] = ""


class InterviewStatusUpdatePayload(BaseModel):
    interview_status: str  # "PASSED", "FAILED", "PENDING"
    notes: Optional[str] = ""

@router.get("/jobs")
async def get_jobs():
    """Returns available job openings and mandatory criteria."""
    return {"status": "success", "jobs": JOB_REQUIREMENTS}

@router.post("/apply")
async def apply_job(
    background_tasks: BackgroundTasks,
    name: str = Form(...),
    email: str = Form(...),
    contact_number: str = Form(...),
    birthday: str = Form(...),
    years_of_experience: float = Form(...),
    position_applied: str = Form(...),
    expected_salary: str = Form("Not Specified"),
    resume_file: UploadFile = File(...)
):
    """
    Candidate Application Endpoint:
    1. Ingests candidate profile and resume document (.pdf, .docx, .txt).
    2. Parses resume text in memory / saves file.
    3. Runs TalentFlow Screening Agent across the 4 weighted pillars.
    4. Automatically triggers Google Meet calendar payload or rejection email draft.
    5. Saves applicant record, expected salary, and evaluation to SQLite.
    6. Automatically syncs record to Google Sheets in real-time.
    7. Returns structured JSON decision.
    """
    if position_applied not in JOB_REQUIREMENTS:
        raise HTTPException(status_code=400, detail=f"Invalid position applied. Must be one of {list(JOB_REQUIREMENTS.keys())}")

    # Read file bytes
    try:
        file_bytes = await resume_file.read()
        if not file_bytes:
            raise HTTPException(status_code=400, detail="Uploaded resume file is empty.")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading uploaded file: {str(e)}")

    # Extract text from resume
    try:
        resume_text, file_type = extract_resume_text(resume_file.filename, file_bytes)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Failed to extract text from resume: {str(e)}")

    # Save uploaded file to uploads directory
    saved_filename = f"{email.replace('@', '_at_')}_{resume_file.filename}"
    saved_path = os.path.join(UPLOAD_DIR, saved_filename)
    try:
        with open(saved_path, "wb") as f:
            f.write(file_bytes)
    except Exception:
        pass

    # Run AI Screening Agent
    evaluation_result = screening_agent.evaluate_candidate(
        candidate_name=name,
        candidate_email=email,
        contact_number=contact_number,
        birthday=birthday,
        years_of_experience=years_of_experience,
        position_applied=position_applied,
        resume_text=resume_text
    )

    # Persist to SQLite Database
    candidate_id = None
    try:
        candidate_id = save_candidate_evaluation(
            candidate_name=name,
            candidate_email=email,
            contact_number=contact_number,
            birthday=birthday,
            years_of_experience=years_of_experience,
            position_applied=position_applied,
            resume_filename=resume_file.filename,
            resume_text=resume_text,
            evaluation_result=evaluation_result,
            expected_salary=expected_salary
        )
        evaluation_result["candidate_id"] = candidate_id
        evaluation_result["expected_salary"] = expected_salary
    except Exception as e:
        evaluation_result["db_save_error"] = str(e)

    # Real-Time Automatic Sync to Google Sheets & n8n
    if candidate_id:
        candidate_record = get_candidate_by_id(candidate_id)
        if candidate_record:
            # Sync immediately to Google Sheets
            sheets_sync_result = sync_candidate_to_sheets(candidate_record)
            evaluation_result["sheets_sync"] = sheets_sync_result
            
            # Sync immediately to n8n Webhook
            n8n_sync_result = sync_candidate_to_n8n(candidate_record)
            evaluation_result["n8n_sync"] = n8n_sync_result

    return evaluation_result

@router.get("/candidates")
async def list_candidates():
    """Returns all candidate records and evaluation statuses."""
    candidates = get_all_candidates()
    return {"status": "success", "count": len(candidates), "candidates": candidates}

from fastapi.responses import FileResponse, PlainTextResponse

@router.get("/candidates/{candidate_id}/resume")
async def get_candidate_resume_file(candidate_id: int):
    """Serves the uploaded candidate resume file (.pdf, .docx, .txt) or formatted text."""
    candidate = get_candidate_by_id(candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    
    email_prefix = candidate["candidate_email"].replace("@", "_at_")
    orig_filename = candidate.get("resume_filename") or f"{candidate['candidate_name'].replace(' ', '_')}_Resume.pdf"
    
    # 1. Search for actual uploaded file in UPLOAD_DIR
    possible_names = [
        f"{email_prefix}_{candidate.get('resume_filename', '')}",
        candidate.get("resume_filename", ""),
        f"{email_prefix}_{candidate.get('candidate_name', '')}_resume.pdf",
        f"{email_prefix}_resume.pdf"
    ]
    
    for fname in possible_names:
        if fname:
            fpath = os.path.join(UPLOAD_DIR, fname)
            if os.path.exists(fpath) and os.path.isfile(fpath):
                ext = os.path.splitext(fname)[1].lower()
                media_type = "application/pdf" if ext == ".pdf" else ("application/vnd.openxmlformats-officedocument.wordprocessingml.document" if ext == ".docx" else "text/plain")
                return FileResponse(
                    path=fpath,
                    filename=orig_filename,
                    media_type=media_type,
                    headers={"Content-Disposition": f"inline; filename=\"{orig_filename}\""}
                )
    
    # Search for any file starting with email prefix
    if os.path.exists(UPLOAD_DIR):
        for f in os.listdir(UPLOAD_DIR):
            if f.startswith(email_prefix):
                fpath = os.path.join(UPLOAD_DIR, f)
                if os.path.isfile(fpath):
                    ext = os.path.splitext(f)[1].lower()
                    media_type = "application/pdf" if ext == ".pdf" else "text/plain"
                    return FileResponse(
                        path=fpath,
                        filename=orig_filename,
                        media_type=media_type,
                        headers={"Content-Disposition": f"inline; filename=\"{orig_filename}\""}
                    )

    # Fallback: Return extracted plain-text resume
    resume_text = candidate.get("resume_text") or "No parsed resume text available for this candidate record."
    doc_content = f"=================================================================\n" \
                  f" CANDIDATE RESUME ARCHIVE - {candidate['candidate_name'].upper()}\n" \
                  f"=================================================================\n" \
                  f"Position Applied : {candidate['position_applied']}\n" \
                  f"Email            : {candidate['candidate_email']}\n" \
                  f"Contact Number   : {candidate.get('contact_number') or 'N/A'}\n" \
                  f"Experience       : {candidate['years_of_experience']} Years\n" \
                  f"Expected Salary  : {candidate.get('expected_salary') or 'Not Specified'}\n" \
                  f"Screening Score  : {candidate['total_score']}/100 ({candidate['decision']})\n" \
                  f"=================================================================\n\n" \
                  f"{resume_text}"
    return PlainTextResponse(
        content=doc_content,
        headers={"Content-Disposition": f"inline; filename=\"{candidate['candidate_name'].replace(' ', '_')}_Resume.txt\""}
    )

@router.get("/candidates/{candidate_id}/scorecard")
async def get_candidate_scorecard_details(candidate_id: int):
    """
    Returns tabulated screening score breakdown with pass/fail rationales,
    4-pillar weights, strengths/gaps, and resume file link for the Scorecard modal.
    """
    candidate = get_candidate_by_id(candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    job_req = JOB_REQUIREMENTS.get(candidate["position_applied"], {})
    
    # Calculate Pillar Breakdown
    hard_score = candidate.get("hard_skills_score") or 0
    exp_score = candidate.get("experience_score") or 0
    edu_score = candidate.get("education_score") or 0
    form_score = candidate.get("form_alignment_score") or 0
    total_score = candidate.get("total_score") or (hard_score + exp_score + edu_score + form_score)
    is_qualified = candidate.get("decision") == "QUALIFIED"
    
    # Check if physical resume file exists
    email_prefix = candidate["candidate_email"].replace("@", "_at_")
    has_file = False
    if os.path.exists(UPLOAD_DIR):
        for f in os.listdir(UPLOAD_DIR):
            if f.startswith(email_prefix) or f == candidate.get("resume_filename"):
                has_file = True
                break

    # Tabulated Matrix Rows
    table_matrix = [
        {
            "pillar": "1. Hard Technical Skills & Tooling",
            "weight": "35%",
            "max_score": 35,
            "awarded_score": hard_score,
            "percentage": round((hard_score / 35) * 100, 1),
            "status": "PASS" if hard_score >= 24 else "FAIL",
            "required_skills": job_req.get("hard_skills", []),
            "analysis": f"Awarded {hard_score}/35 points based on core technology matches in parsed resume."
        },
        {
            "pillar": "2. Relevant Industry Experience",
            "weight": "35%",
            "max_score": 35,
            "awarded_score": exp_score,
            "percentage": round((exp_score / 35) * 100, 1),
            "status": "PASS" if exp_score >= 24 else "FAIL",
            "candidate_exp": f"{candidate.get('years_of_experience', 0)} Yrs",
            "required_exp": f"{job_req.get('min_years_experience', 0)}+ Yrs",
            "analysis": f"Candidate possesses {candidate.get('years_of_experience', 0)} years vs {job_req.get('min_years_experience', 0)}+ years baseline threshold."
        },
        {
            "pillar": "3. Educational Background & Degrees",
            "weight": "15%",
            "max_score": 15,
            "awarded_score": edu_score,
            "percentage": round((edu_score / 15) * 100, 1),
            "status": "PASS" if edu_score >= 10 else "FAIL",
            "preferred_degrees": job_req.get("preferred_education", []),
            "analysis": f"Awarded {edu_score}/15 points for verified university degree or relevant certifications."
        },
        {
            "pillar": "4. Form Completeness & Cultural Fit",
            "weight": "15%",
            "max_score": 15,
            "awarded_score": form_score,
            "percentage": round((form_score / 15) * 100, 1),
            "status": "PASS" if form_score >= 10 else "FAIL",
            "expected_salary": candidate.get("expected_salary", "Not Specified"),
            "analysis": f"Awarded {form_score}/15 points for form data completeness, expected salary, and alignment keywords."
        }
    ]

    # Pass/Fail Decision Narrative
    if is_qualified:
        decision_narrative = f"QUALIFIED (PASSED SCREENING): Overall composite score of {total_score}/100 meets the 70.0% benchmark. Candidate demonstrates strong technical stack alignment, required {job_req.get('min_years_experience', 0)}+ years experience, and verified background qualifications."
    else:
        gaps_summary = ", ".join(candidate.get("gaps") or ["below composite 70% benchmark threshold"])
        decision_narrative = f"DISQUALIFIED (FAILED SCREENING): Overall composite score of {total_score}/100 falls below the 70.0% passing benchmark. Primary disqualifying factors: {gaps_summary}."

    return {
        "status": "success",
        "candidate": candidate,
        "job_requirements": job_req,
        "is_qualified": is_qualified,
        "total_score": total_score,
        "passing_threshold": 70,
        "decision_narrative": decision_narrative,
        "table_matrix": table_matrix,
        "strengths": candidate.get("strengths") or [],
        "gaps": candidate.get("gaps") or [],
        "resume_metadata": {
            "filename": candidate.get("resume_filename") or f"{candidate['candidate_name']}_Resume.pdf",
            "has_uploaded_file": has_file,
            "resume_view_url": f"/api/candidates/{candidate_id}/resume",
            "resume_text_preview": (candidate.get("resume_text") or "")[:500] + "..." if candidate.get("resume_text") else "No text extracted."
        }
    }

@router.patch("/candidates/{candidate_id}/interview-status")
async def update_interview_status(candidate_id: int, payload: InterviewStatusUpdatePayload):
    """
    Updates candidate interview outcome:
    - If PASSED -> status changes to "FOR_ASSESSMENT"
    - If FAILED -> status changes to "INTERVIEW_FAILED"
    - If PENDING -> status reverts to "INTERVIEW_SCHEDULED"
    Automatically updates SQLite and pushes real-time update to Google Sheets and n8n.
    """
    candidate = get_candidate_by_id(candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    outcome = payload.interview_status.upper().strip()
    if outcome == "PASSED":
        new_status = "FOR_ASSESSMENT"
    elif outcome == "FAILED":
        new_status = "INTERVIEW_FAILED"
    else:
        outcome = "PENDING"
        new_status = "INTERVIEW_SCHEDULED" if candidate["decision"] == "QUALIFIED" else "SCREENING_REJECTED"

    updated = update_candidate_interview_status(
        candidate_id=candidate_id,
        interview_status=outcome,
        new_status=new_status,
        notes=payload.notes or ""
    )

    # Real-Time Automatic Sync to Google Sheets & n8n Interview Status Webhook
    sheets_res = sync_candidate_to_sheets(updated)
    n8n_res = sync_interview_status_to_n8n(updated)

class FinalDecisionPayload(BaseModel):
    decision: str  # "HIRE", "READY_FOR_ONBOARDING", "REJECT", "REJECTED"
    notes: Optional[str] = ""

@router.get("/candidates/{candidate_id}/dossier")
async def get_candidate_comprehensive_dossier(candidate_id: int):
    """
    Retrieves full 4-stage recruitment dossier for candidate (Screening, Interview, Assessment, References).
    Used by HR Admin for final hiring decision.
    """
    dossier = get_candidate_dossier(candidate_id)
    if not dossier:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return {
        "status": "success",
        "dossier": dossier
    }

@router.post("/candidates/{candidate_id}/final-decision")
async def record_candidate_final_decision(candidate_id: int, payload: FinalDecisionPayload):
    """
    Records the final hiring decision (READY_FOR_ONBOARDING vs REJECTED_POST_BG_CHECK).
    Updates candidate SQLite status and synchronizes to Google Sheets.
    """
    candidate = get_candidate_by_id(candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")

    updated = update_candidate_final_decision(
        candidate_id=candidate_id,
        decision=payload.decision,
        notes=payload.notes or ""
    )

    # Sync updated status to Google Sheets
    sheets_res = sync_candidate_to_sheets(updated)

    return {
        "status": "success",
        "candidate": updated,
        "final_status": updated["status"],
        "sheets_sync": sheets_res
    }


# ========================================================
# Google Sheets Sync Endpoints
# ========================================================

@router.get("/sheets/settings")
async def get_sheets_settings():
    """Returns Google Sheets webhook config and auto-sync status."""
    webhook_url = get_configured_webhook_url()
    auto_sync = is_auto_sync_enabled()
    return {
        "status": "success",
        "webhook_url": webhook_url,
        "is_connected": bool(webhook_url),
        "auto_sync_enabled": auto_sync,
        "apps_script_template": GOOGLE_APPS_SCRIPT_TEMPLATE
    }

@router.post("/sheets/settings")
async def save_sheets_settings(payload: SheetSettingsPayload):
    """Saves the Google Sheets Webhook URL."""
    set_setting("google_sheet_webhook_url", payload.webhook_url.strip())
    return {
        "status": "success",
        "message": "Google Sheets webhook URL saved successfully.",
        "webhook_url": payload.webhook_url.strip()
    }

@router.post("/sheets/auto-sync-toggle")
async def toggle_auto_sync(payload: AutoSyncTogglePayload):
    """Toggles automatic real-time sync on or off."""
    set_setting("auto_sync_enabled", "true" if payload.enabled else "false")
    return {
        "status": "success",
        "auto_sync_enabled": payload.enabled,
        "message": f"Automatic Google Sheets sync is now {'ENABLED' if payload.enabled else 'PAUSED'}."
    }

@router.post("/sheets/sync-all")
async def trigger_sheets_sync_all():
    """Synchronizes all stored SQLite candidates to the configured Google Sheet."""
    candidates = get_all_candidates()
    if not candidates:
        return {"status": "warning", "message": "No candidate records found in pipeline to sync."}
    
    result = sync_all_candidates_to_sheets(candidates)
    return result

# ========================================================
# n8n Webhook Integration Endpoints (4 Distinct Lifecycle Webhooks)
# ========================================================

@router.get("/n8n/settings")
async def get_n8n_settings():
    """Returns all 4 n8n webhook configurations and active status."""
    app_url = get_configured_n8n_webhook_url()
    interview_url = get_configured_n8n_interview_webhook_url()
    assessment_url = get_configured_n8n_assessment_webhook_url()
    bgcheck_url = get_configured_n8n_bgcheck_webhook_url()
    sync_enabled = is_n8n_sync_enabled()
    return {
        "status": "success",
        "webhook_url": app_url,
        "interview_webhook_url": interview_url,
        "assessment_webhook_url": assessment_url,
        "bgcheck_webhook_url": bgcheck_url,
        "is_connected": bool(app_url or interview_url or assessment_url or bgcheck_url),
        "sync_enabled": sync_enabled
    }

@router.post("/n8n/settings")
async def save_n8n_settings(payload: N8nSettingsPayload):
    """Saves all 4 dedicated n8n recruitment lifecycle webhook URLs."""
    set_all_n8n_webhook_settings(
        app_url=payload.webhook_url,
        interview_url=payload.interview_webhook_url,
        assessment_url=payload.assessment_webhook_url,
        bgcheck_url=payload.bgcheck_webhook_url,
        enabled=payload.enabled
    )
    return {
        "status": "success",
        "message": "All 4 n8n Webhook configurations saved successfully.",
        "webhook_url": (payload.webhook_url or "").strip(),
        "interview_webhook_url": (payload.interview_webhook_url or "").strip(),
        "assessment_webhook_url": (payload.assessment_webhook_url or "").strip(),
        "bgcheck_webhook_url": (payload.bgcheck_webhook_url or "").strip()
    }

@router.post("/n8n/toggle")
async def toggle_n8n_sync(payload: AutoSyncTogglePayload):
    """Toggles n8n webhook integration on or off."""
    set_setting("n8n_sync_enabled", "true" if payload.enabled else "false")
    return {
        "status": "success",
        "sync_enabled": payload.enabled,
        "message": f"n8n Webhook sync is now {'ENABLED' if payload.enabled else 'PAUSED'}."
    }

# 1. Test Application & Calendar Webhook
@router.post("/n8n/test")
async def test_n8n_webhook():
    """Sends a sample test candidate payload to the configured application webhook."""
    sample_candidate = {
        "id": 9999,
        "candidate_name": "Test Candidate (Application Verification)",
        "candidate_email": "test.applicant@virenesis.com",
        "contact_number": "+1-555-0199",
        "birthday": "1994-05-15",
        "years_of_experience": 4.5,
        "position_applied": "Data Engineer",
        "hard_skills_score": 90,
        "experience_score": 85,
        "education_score": 90,
        "form_alignment_score": 95,
        "total_score": 89,
        "decision": "QUALIFIED",
        "status": "QUALIFIED",
        "interview_status": "PENDING",
        "interview_notes": "Sample test payload from Virenesis Admin settings.",
        "strengths": ["Python", "SQL", "Spark", "Airflow", "Cloud Warehousing"],
        "gaps": ["None identified"],
        "resume_filename": "sample_resume.pdf",
        "created_at": "2026-08-28T23:45:00Z"
    }
    result = sync_candidate_to_n8n(sample_candidate)
    return result

# 2. Test Interview Passed Webhook
@router.post("/n8n/test-interview-passed")
async def test_n8n_interview_passed_webhook():
    """Sends a sample PASSED interview payload to the interview status webhook."""
    sample_interview_passed = {
        "id": 8888,
        "candidate_name": "Alex Mercer (Interview Passed Test)",
        "candidate_email": "alex.mercer@virenesis.com",
        "contact_number": "+1-555-0188",
        "position_applied": "Senior Data Engineer",
        "interview_status": "PASSED",
        "status": "FOR_ASSESSMENT",
        "interview_notes": "Candidate passed technical interview round with flying colors. Proceeding to online technical assessment.",
        "created_at": "2026-08-29T01:00:00Z"
    }
    result = sync_interview_status_to_n8n(sample_interview_passed)
    return result

# 3. Test Assessment Passed Webhook
@router.post("/n8n/test-assessment-passed")
async def test_n8n_assessment_passed_webhook():
    """Sends a sample PASSED assessment result payload to the assessment webhook."""
    sample_assessment_passed = {
        "submission_id": 7777,
        "candidate_id": 8888,
        "candidate_name": "Alex Mercer (Assessment Passed Test)",
        "candidate_email": "alex.mercer@virenesis.com",
        "role_title": "Data Engineer",
        "role_slug": "data-engineer",
        "score_percentage": 86.7,
        "correct_count": 26,
        "total_questions": 30,
        "status": "PASSED",
        "created_at": "2026-08-29T01:30:00Z"
    }
    result = sync_assessment_result_to_n8n(sample_assessment_passed)
    return result

# 4. Test Background Check Webhook
@router.post("/n8n/test-background-check")
async def test_n8n_background_check_webhook():
    """Sends a sample background check with 2 character references."""
    sample_bg_check = {
        "id": 6666,
        "candidate_id": 8888,
        "candidate_name": "Alex Mercer",
        "candidate_email": "alex.mercer@virenesis.com",
        "candidate_position": "Data Engineer",
        "candidate_phone": "+1 (555) 0188",
        "references": [
            {
                "ref_number": 1,
                "name": "Sarah Connor",
                "relationship": "Direct Supervisor / Manager",
                "company": "Cyberdyne Data Systems",
                "email": "sarah.connor@example.com",
                "phone": "+1-555-4321"
            },
            {
                "ref_number": 2,
                "name": "Miles Dyson",
                "relationship": "Lead Architect / Tech Lead",
                "company": "Global Neural Networks",
                "email": "miles.dyson@example.com",
                "phone": "+1-555-8765"
            }
        ]
    }
    result = sync_background_check_to_n8n(sample_bg_check)
    return result

# ========================================================
# Background Check & Reference Verification Endpoints
# ========================================================

@router.post("/background-check/submit")
async def submit_background_check_form(payload: BackgroundCheckSubmitPayload):
    """
    Submits candidate character references:
    1. Saves references to database.
    2. Updates candidate pipeline status to BACKGROUND_CHECK_IN_PROGRESS.
    3. Auto-syncs updated candidate record to Google Sheets.
    4. Dispatches payload to n8n Background Check Webhook to email references.
    """
    ref_dicts = [r.dict() for r in payload.references]
    bg_id = save_background_check(
        candidate_id=payload.candidate_id,
        candidate_name=payload.candidate_name,
        candidate_email=payload.candidate_email,
        position_applied=payload.candidate_position,
        candidate_phone=payload.candidate_phone,
        references=ref_dicts
    )

    bg_payload = {
        "id": bg_id,
        "candidate_id": payload.candidate_id,
        "candidate_name": payload.candidate_name,
        "candidate_email": payload.candidate_email,
        "candidate_position": payload.candidate_position,
        "candidate_phone": payload.candidate_phone,
        "references": ref_dicts
    }

    n8n_res = sync_background_check_to_n8n(bg_payload)

    # Auto-sync candidate's new status to Google Sheets
    sheets_res = None
    try:
        cand = None
        if payload.candidate_id:
            cand = get_candidate_by_id(payload.candidate_id)
        if not cand and payload.candidate_email:
            conn = get_db_connection()
            c_row = conn.cursor().execute("SELECT * FROM candidates WHERE LOWER(TRIM(candidate_email)) = LOWER(TRIM(?)) ORDER BY id DESC LIMIT 1", (payload.candidate_email,)).fetchone()
            if c_row:
                cand = dict(c_row)
            conn.close()
        
        if cand:
            sheets_res = sync_candidate_to_sheets(cand)
    except Exception as e:
        print(f"Sheets sync error on background check submit: {e}")

    return {
        "status": "success",
        "background_check_id": bg_id,
        "candidate_name": payload.candidate_name,
        "references_submitted": len(ref_dicts),
        "n8n_sync": n8n_res,
        "google_sheets_sync": sheets_res
    }

@router.get("/background-check/history")
async def list_background_checks():
    """Retrieves all candidate background check submissions."""
    records = get_all_background_checks()
    return {"status": "success", "total": len(records), "background_checks": records}

@router.post("/reference-check/submit")
async def submit_reference_check_response(payload: ReferenceCheckSubmitPayload):
    """
    Submits completed 5-question reference questionnaire from a candidate reference:
    1. Saves reference feedback.
    2. Advances candidate status (BG_CHECK_1_OF_2 -> BG_CHECK_COMPLETED).
    3. Auto-syncs updated status and notes to Google Sheets.
    """
    feedback_id = save_reference_feedback(
        candidate_id=payload.candidate_id,
        candidate_name=payload.candidate_name,
        reference_name=payload.reference_name,
        relationship=payload.relationship,
        answers=payload.answers,
        additional_comments=payload.additional_comments or ""
    )

    # Retrieve candidate record to get updated status and sync to Google Sheets
    cand = None
    sheets_res = None
    try:
        if payload.candidate_id:
            cand = get_candidate_by_id(payload.candidate_id)
        if not cand and payload.candidate_name:
            conn = get_db_connection()
            c_row = conn.cursor().execute("SELECT * FROM candidates WHERE LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) ORDER BY id DESC LIMIT 1", (payload.candidate_name,)).fetchone()
            if c_row:
                cand = dict(c_row)
            conn.close()

        if cand:
            sheets_res = sync_candidate_to_sheets(cand)
    except Exception as e:
        print(f"Sheets sync error on reference check submit: {e}")

    return {
        "status": "success",
        "feedback_id": feedback_id,
        "candidate_status": cand.get("status") if cand else "BG_CHECK_UPDATED",
        "google_sheets_sync": sheets_res,
        "message": f"Reference evaluation from {payload.reference_name} saved successfully."
    }

@router.get("/export-csv")
async def export_candidates_csv():
    """Exports all pipeline candidate records as a downloadable CSV for Excel / Google Sheets."""
    candidates = get_all_candidates()
    output = io.StringIO()
    writer = csv.writer(output)
    
    # Header Row
    writer.writerow([
        "ID", "Application Date", "Candidate Name", "Email", "Contact", "Birthday",
        "Experience (Yrs)", "Position", "Hard Skills Score", "Experience Score",
        "Education Score", "Form Score", "Total Score", "Decision", "Pipeline Status",
        "Interview Status", "Interview Notes", "Google Meet Link", "Strengths", 
        "Gaps / Red Flags", "Resume File"
    ])

    for c in candidates:
        eval_data = c.get("full_evaluation", {}).get("evaluation", {})
        action_data = c.get("full_evaluation", {}).get("action_taken", {})
        meet_details = c.get("meet_details") or action_data.get("google_meet_details") or {}

        strengths = "; ".join(c.get("strengths") or eval_data.get("strengths", []))
        gaps = "; ".join(c.get("gaps") or eval_data.get("red_flags_or_gaps", []))

        writer.writerow([
            c.get("id"),
            c.get("created_at"),
            c.get("candidate_name"),
            c.get("candidate_email"),
            c.get("contact_number"),
            c.get("birthday"),
            c.get("years_of_experience"),
            c.get("position_applied"),
            c.get("hard_skills_score"),
            c.get("experience_score"),
            c.get("education_score"),
            c.get("form_alignment_score"),
            c.get("total_score"),
            c.get("decision"),
            c.get("status"),
            c.get("interview_status", "PENDING"),
            c.get("interview_notes", ""),
            meet_details.get("google_meet_url", "N/A"),
            strengths,
            gaps,
            c.get("resume_filename")
        ])

    csv_data = output.getvalue()
    return Response(
        content=csv_data,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=virenesis_hr_pipeline_export.csv"}
    )

# --- Role-Specific Assessment API Endpoints ---

class AssessmentVerifyAccessPayload(BaseModel):
    identifier: str
    email: Optional[str] = None
    role_slug: Optional[str] = None

class AssessmentSubmitPayload(BaseModel):
    candidate_name: str
    candidate_email: str
    role_slug: str
    answers: Dict[str, str]  # e.g., {"1": "A", "2": "B", ...}
    candidate_id: Optional[int] = None

@router.post("/assessments/verify-access")
async def verify_candidate_assessment_access(payload: AssessmentVerifyAccessPayload):
    """
    Validates candidate access to assessment by Application Reference ID or Email.
    Enforces single-attempt security policy to prevent question bank leakage.
    """
    result = verify_assessment_access(
        identifier=payload.identifier,
        email=payload.email,
        role_slug=payload.role_slug
    )
    return result

@router.get("/assessments")
async def list_assessments():
    """Returns the list of all available role-specific assessments with summary metadata."""
    assessments_summary = []
    for item in ASSESSMENT_DATA:
        assessments_summary.append({
            "role": item["role"],
            "role_slug": item["role_slug"],
            "title": item["title"],
            "description": item["description"],
            "time_limit_minutes": item.get("time_limit_minutes", 45),
            "total_questions": len(item["questions"]),
            "form_link": f"/assessment/{item['role_slug']}"
        })
    return {"status": "success", "assessments": assessments_summary}

@router.get("/assessments/{role_slug}")
async def get_assessment_for_exam(role_slug: str, include_answers: bool = False):
    """
    Returns the exam questionnaire for a specific role.
    If include_answers is False (default for candidates), correct answers and explanations are masked during the live exam.
    """
    assessment = get_assessment_by_slug(role_slug)
    if not assessment:
        raise HTTPException(status_code=404, detail=f"Assessment for role '{role_slug}' not found.")
    
    questions = []
    for q in assessment["questions"]:
        q_copy = {
            "id": q["id"],
            "type": q["type"],
            "category": q["category"],
            "question": q["question"],
            "options": q["options"]
        }
        if include_answers:
            q_copy["correct_answer"] = q.get("correct_answer")
            q_copy["explanation"] = q.get("explanation")
        questions.append(q_copy)
        
    return {
        "status": "success",
        "role": assessment["role"],
        "role_slug": assessment["role_slug"],
        "title": assessment["title"],
        "description": assessment["description"],
        "time_limit_minutes": assessment.get("time_limit_minutes", 45),
        "total_questions": len(questions),
        "questions": questions
    }

@router.post("/assessments/submit")
async def submit_candidate_assessment(payload: AssessmentSubmitPayload):
    """
    Candidate Assessment Submission Endpoint:
    1. Validates and grades candidate answers against the exam answer key.
    2. Calculates score percentage and pass/fail outcome (70% passing threshold).
    3. Persists assessment attempt to SQLite database linked to candidate profile.
    4. Returns score breakdown, result status, and detailed question explanations.
    """
    assessment = get_assessment_by_slug(payload.role_slug)
    if not assessment:
        raise HTTPException(status_code=404, detail=f"Assessment for role '{payload.role_slug}' not found.")
    
    try:
        grade_result = grade_assessment(payload.role_slug, payload.answers)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error grading assessment: {str(e)}")
    
    # Save submission in database
    try:
        submission_id = save_assessment_submission(
            candidate_name=payload.candidate_name,
            candidate_email=payload.candidate_email,
            role_slug=payload.role_slug,
            role_title=assessment["role"],
            total_questions=grade_result["total_questions"],
            correct_count=grade_result["correct_count"],
            score_percentage=grade_result["score_percentage"],
            status=grade_result["status"],
            answers=payload.answers,
            breakdown=grade_result["breakdown"],
            candidate_id=payload.candidate_id
        )
        grade_result["submission_id"] = submission_id
    except Exception as e:
        # Don't fail grading if logging fails
        grade_result["save_error"] = str(e)
        
    # Sync assessment submission to dedicated n8n Assessment Result Webhook
    n8n_assessment_payload = {
        "submission_id": grade_result.get("submission_id"),
        "candidate_id": payload.candidate_id,
        "candidate_name": payload.candidate_name,
        "candidate_email": payload.candidate_email,
        "role_title": assessment["role"],
        "role_slug": payload.role_slug,
        "score_percentage": grade_result["score_percentage"],
        "correct_count": grade_result["correct_count"],
        "total_questions": grade_result["total_questions"],
        "status": grade_result["status"],
        "breakdown": grade_result["breakdown"]
    }
    n8n_sync_res = sync_assessment_result_to_n8n(n8n_assessment_payload)
    grade_result["n8n_sync"] = n8n_sync_res

    return {
        "status": "success",
        "result": grade_result
    }

@router.get("/assessments-history")
async def list_assessment_submissions():
    """Retrieves all completed candidate assessment submissions for HR evaluation."""
    submissions = get_all_assessments()
    return {"status": "success", "total": len(submissions), "submissions": submissions}

@router.get("/hrportal/talentairflow/all-answer-keys")
@router.get("/hrportal/all-answer-keys")
@router.get("/admin/all-answer-keys")
async def get_all_assessment_answer_keys():
    """
    Returns the complete list of all role assessments with full 30 questions,
    verified answer keys (A, B, C, D), and in-depth subject matter explanations for HR admin review.
    """
    return {
        "status": "success",
        "total_assessments": len(ASSESSMENT_DATA),
        "assessments": ASSESSMENT_DATA
    }

@router.get("/hrportal/talentairflow/job-requirements")
@router.get("/hrportal/talentairflow/role-qualifications")
@router.get("/hrportal/job-requirements")
@router.get("/hrportal/role-qualifications")
@router.get("/admin/job-requirements")
@router.get("/admin/role-qualifications")
async def get_all_job_requirements():
    """
    Returns all role criteria, mandatory qualifications, minimum experience,
    hard skills stack, education preferences, culture keywords, and scoring weights.
    """
    return {
        "status": "success",
        "total_roles": len(JOB_REQUIREMENTS),
        "scoring_weights": {
            "hard_skills": "35% (Technical proficiency, libraries & tooling match)",
            "experience": "35% (Years in role vs minimum baseline threshold)",
            "education": "15% (Relevant university degree or certifications)",
            "culture_and_form": "15% (Completeness, alignment keywords & communication)"
        },
        "passing_threshold": "70.0% benchmark to advance to Stage 2 Interview & Stage 3 Technical Assessment",
        "roles": JOB_REQUIREMENTS
    }


