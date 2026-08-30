import json
import httpx
from typing import Dict, Any, List, Optional
from app.database import get_setting, set_setting
from app.config import (
    N8N_WEBHOOK_URL,
    N8N_INTERVIEW_WEBHOOK_URL,
    N8N_ASSESSMENT_WEBHOOK_URL,
    N8N_BACKGROUND_CHECK_WEBHOOK_URL
)

HEADERS = {
    "User-Agent": "Virenesis-Recruitment-Agent/1.0",
    "Content-Type": "application/json",
    "Accept": "application/json, text/plain, */*"
}

# ========================================================
# Webhook URL Retrieval Helpers
# ========================================================

def get_configured_n8n_webhook_url() -> str:
    """1. Application & Google Calendar Webhook URL."""
    saved_url = get_setting("n8n_webhook_url")
    return saved_url.strip() if saved_url else N8N_WEBHOOK_URL.strip()

def get_configured_n8n_interview_webhook_url() -> str:
    """2. Interview Status (Passed / Failed) Webhook URL."""
    saved_url = get_setting("n8n_interview_webhook_url")
    return saved_url.strip() if saved_url else N8N_INTERVIEW_WEBHOOK_URL.strip()

def get_configured_n8n_assessment_webhook_url() -> str:
    """3. Assessment Result (Passed / Failed) Webhook URL."""
    saved_url = get_setting("n8n_assessment_webhook_url")
    return saved_url.strip() if saved_url else N8N_ASSESSMENT_WEBHOOK_URL.strip()

def get_configured_n8n_bgcheck_webhook_url() -> str:
    """4. Background Check & Reference Verification Webhook URL."""
    saved_url = get_setting("n8n_bgcheck_webhook_url")
    return saved_url.strip() if saved_url else N8N_BACKGROUND_CHECK_WEBHOOK_URL.strip()

def is_n8n_sync_enabled() -> bool:
    """Returns whether automatic n8n webhook triggering is enabled (default: True)."""
    return get_setting("n8n_sync_enabled", "true").lower() == "true"

def set_all_n8n_webhook_settings(
    app_url: Optional[str] = None,
    interview_url: Optional[str] = None,
    assessment_url: Optional[str] = None,
    bgcheck_url: Optional[str] = None,
    enabled: Optional[bool] = None
):
    """Saves all 4 separate n8n webhook URLs."""
    if app_url is not None:
        set_setting("n8n_webhook_url", app_url.strip())
    if interview_url is not None:
        set_setting("n8n_interview_webhook_url", interview_url.strip())
    if assessment_url is not None:
        set_setting("n8n_assessment_webhook_url", assessment_url.strip())
    if bgcheck_url is not None:
        set_setting("n8n_bgcheck_webhook_url", bgcheck_url.strip())
    if enabled is not None:
        set_setting("n8n_sync_enabled", "true" if enabled else "false")

def set_n8n_webhook_settings(url: str, interview_url: Optional[str] = None, enabled: Optional[bool] = None):
    """Backward-compatible setter."""
    set_all_n8n_webhook_settings(app_url=url, interview_url=interview_url, enabled=enabled)

# ========================================================
# Webhook Dispatchers
# ========================================================

def sync_candidate_to_n8n(candidate: Dict[str, Any]) -> Dict[str, Any]:
    """1. Sends candidate application to the Application & Calendar Webhook."""
    webhook_url = get_configured_n8n_webhook_url()
    if not webhook_url:
        return {"status": "skipped", "message": "n8n Application Webhook URL is not configured."}
    if not is_n8n_sync_enabled():
        return {"status": "skipped", "message": "n8n Webhook sync is paused."}

    eval_data = candidate.get("full_evaluation", {}).get("evaluation", {})
    action_data = candidate.get("full_evaluation", {}).get("action_taken", {})
    meet_details = candidate.get("meet_details") or action_data.get("google_meet_details") or {}
    score = candidate.get("total_score") or eval_data.get("total_score", 0)
    decision = candidate.get("decision") or candidate.get("status") or ("QUALIFIED" if score >= 70 else "DISQUALIFIED")

    payload = {
        "event_type": "candidate_application",
        "candidate_id": candidate.get("id"),
        "candidate_name": candidate.get("candidate_name", ""),
        "candidate_email": candidate.get("candidate_email", ""),
        "contact_number": candidate.get("contact_number", ""),
        "birthday": candidate.get("birthday", ""),
        "years_of_experience": candidate.get("years_of_experience", 0),
        "position_applied": candidate.get("position_applied", ""),
        "expected_salary": candidate.get("expected_salary", "Not Specified"),
        "hard_skills_score": candidate.get("hard_skills_score", 0),
        "experience_score": candidate.get("experience_score", 0),
        "education_score": candidate.get("education_score", 0),
        "form_alignment_score": candidate.get("form_alignment_score", 0),
        "overall_score": score,
        "score_percentage": score,
        "qualification_status": decision.upper(),
        "status": decision.upper(),
        "decision": decision.upper(),
        "is_qualified": decision.upper() == "QUALIFIED",
        "interview_status": candidate.get("interview_status", "PENDING"),
        "interview_notes": candidate.get("interview_notes", ""),
        "google_meet_url": meet_details.get("google_meet_url", ""),
        "strengths": candidate.get("strengths") or eval_data.get("strengths", []),
        "gaps": candidate.get("gaps") or eval_data.get("red_flags_or_gaps", []),
        "resume_filename": candidate.get("resume_filename", ""),
        "timestamp": candidate.get("created_at", "")
    }

    return _post_to_webhook(webhook_url, payload, "Application Webhook")

def sync_interview_status_to_n8n(candidate: Dict[str, Any]) -> Dict[str, Any]:
    """2. Sends candidate interview outcome to Interview Status Webhook."""
    webhook_url = get_configured_n8n_interview_webhook_url()
    if not webhook_url:
        return {"status": "skipped", "message": "n8n Interview Webhook URL is not configured."}
    if not is_n8n_sync_enabled():
        return {"status": "skipped", "message": "n8n Webhook sync is paused."}

    payload = {
        "event_type": "interview_status_update",
        "candidate_id": candidate.get("id"),
        "candidate_name": candidate.get("candidate_name", ""),
        "candidate_email": candidate.get("candidate_email", ""),
        "contact_number": candidate.get("contact_number", ""),
        "position_applied": candidate.get("position_applied", ""),
        "interview_status": candidate.get("interview_status", "PENDING"),
        "status": candidate.get("status", "INTERVIEW_SCHEDULED"),
        "new_status": candidate.get("status", "FOR_ASSESSMENT"),
        "interview_notes": candidate.get("interview_notes", ""),
        "timestamp": candidate.get("created_at", "")
    }

    return _post_to_webhook(webhook_url, payload, "Interview Status Webhook")

def sync_assessment_result_to_n8n(assessment: Dict[str, Any]) -> Dict[str, Any]:
    """3. Sends completed assessment exam result to Assessment Result Webhook."""
    webhook_url = get_configured_n8n_assessment_webhook_url()
    if not webhook_url:
        return {"status": "skipped", "message": "n8n Assessment Result Webhook URL is not configured."}
    if not is_n8n_sync_enabled():
        return {"status": "skipped", "message": "n8n Webhook sync is paused."}

    score_pct = assessment.get("score_percentage", 0.0)
    status = assessment.get("status", "PASSED" if score_pct >= 70.0 else "FAILED")
    is_passed = score_pct >= 70.0 or status == "PASSED"

    payload = {
        "event_type": "assessment_result",
        "submission_id": assessment.get("submission_id"),
        "candidate_id": assessment.get("candidate_id"),
        "candidate_name": assessment.get("candidate_name", ""),
        "candidate_email": assessment.get("candidate_email", ""),
        "position_applied": assessment.get("role_title") or assessment.get("role") or "Technical Assessment",
        "role_slug": assessment.get("role_slug", ""),
        "score": score_pct,
        "score_percentage": score_pct,
        "correct_count": assessment.get("correct_count", 0),
        "total_questions": assessment.get("total_questions", 30),
        "status": "PASSED" if is_passed else "FAILED",
        "is_passed": is_passed,
        "is_failed": not is_passed,
        "next_stage": "BACKGROUND_CHECK" if is_passed else "REJECTED",
        "timestamp": assessment.get("created_at", "")
    }

    return _post_to_webhook(webhook_url, payload, "Assessment Result Webhook")

def sync_background_check_to_n8n(bg_data: Dict[str, Any]) -> Dict[str, Any]:
    """4. Sends candidate's submitted character references to Background Check Webhook."""
    webhook_url = get_configured_n8n_bgcheck_webhook_url()
    if not webhook_url:
        return {"status": "skipped", "message": "n8n Background Check Webhook URL is not configured."}
    if not is_n8n_sync_enabled():
        return {"status": "skipped", "message": "n8n Webhook sync is paused."}

    payload = {
        "event_type": "background_check_initiated",
        "background_check_id": bg_data.get("id"),
        "candidate_id": bg_data.get("candidate_id"),
        "candidate_name": bg_data.get("candidate_name", ""),
        "candidate_email": bg_data.get("candidate_email", ""),
        "candidate_position": bg_data.get("candidate_position", "") or bg_data.get("position_applied", ""),
        "candidate_phone": bg_data.get("candidate_phone", ""),
        "references": bg_data.get("references", []),
        "status": "BACKGROUND_CHECK_IN_PROGRESS"
    }

    return _post_to_webhook(webhook_url, payload, "Background Check Webhook")

def _post_to_webhook(url: str, payload: Dict[str, Any], webhook_label: str) -> Dict[str, Any]:
    """Helper to dispatch HTTP POST to an n8n webhook."""
    try:
        with httpx.Client(follow_redirects=True, timeout=20.0) as client:
            response = client.post(url, json=payload, headers=HEADERS)
            if response.status_code not in [200, 201, 202]:
                return {
                    "status": "error",
                    "status_code": response.status_code,
                    "message": f"{webhook_label} returned HTTP {response.status_code}: {response.text[:200]}"
                }
            return {
                "status": "success",
                "status_code": response.status_code,
                "message": f"Successfully delivered payload to {webhook_label}."
            }
    except Exception as e:
        return {"status": "error", "message": f"Failed to send to {webhook_label}: {str(e)}"}

# Backward-compatible alias
sync_assessment_to_n8n = sync_assessment_result_to_n8n
