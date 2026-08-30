import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "recruitment.db")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # 1. Create Candidates Table if it doesn't exist
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS candidates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_name TEXT NOT NULL,
            candidate_email TEXT NOT NULL,
            contact_number TEXT,
            birthday TEXT,
            years_of_experience REAL,
            position_applied TEXT NOT NULL,
            expected_salary TEXT DEFAULT '',
            resume_filename TEXT,
            resume_text TEXT,
            hard_skills_score INTEGER,
            experience_score INTEGER,
            education_score INTEGER,
            form_alignment_score INTEGER,
            total_score INTEGER,
            decision TEXT NOT NULL,
            strengths_json TEXT,
            gaps_json TEXT,
            status TEXT NOT NULL,
            interview_status TEXT DEFAULT 'PENDING',
            interview_notes TEXT DEFAULT '',
            meet_details_json TEXT,
            email_draft_json TEXT,
            full_evaluation_json TEXT,
            synced_to_sheets INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    # 2. Check and safely migrate columns for existing SQLite databases
    cursor.execute("PRAGMA table_info(candidates)")
    existing_cols = [row["name"] for row in cursor.fetchall()]
    
    if "expected_salary" not in existing_cols:
        try:
            cursor.execute("ALTER TABLE candidates ADD COLUMN expected_salary TEXT DEFAULT ''")
        except Exception:
            pass

    if "synced_to_sheets" not in existing_cols:
        try:
            cursor.execute("ALTER TABLE candidates ADD COLUMN synced_to_sheets INTEGER DEFAULT 0")
        except Exception:
            pass

    if "interview_status" not in existing_cols:
        try:
            cursor.execute("ALTER TABLE candidates ADD COLUMN interview_status TEXT DEFAULT 'PENDING'")
        except Exception:
            pass

    if "interview_notes" not in existing_cols:
        try:
            cursor.execute("ALTER TABLE candidates ADD COLUMN interview_notes TEXT DEFAULT ''")
        except Exception:
            pass

    # 3. Create Candidate Assessments Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS candidate_assessments (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_id INTEGER,
            candidate_name TEXT NOT NULL,
            candidate_email TEXT NOT NULL,
            role_slug TEXT NOT NULL,
            role_title TEXT NOT NULL,
            total_questions INTEGER NOT NULL,
            correct_count INTEGER NOT NULL,
            score_percentage REAL NOT NULL,
            status TEXT NOT NULL,
            answers_json TEXT,
            breakdown_json TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (candidate_id) REFERENCES candidates (id)
        )
    """)

    # 4. Create Background Checks Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS background_checks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_id INTEGER,
            candidate_name TEXT NOT NULL,
            candidate_email TEXT NOT NULL,
            position_applied TEXT NOT NULL,
            candidate_phone TEXT,
            references_json TEXT,
            status TEXT DEFAULT 'PENDING_REFERENCES',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (candidate_id) REFERENCES candidates (id)
        )
    """)

    # 5. Create Reference Feedbacks Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS reference_feedbacks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_id INTEGER,
            candidate_name TEXT NOT NULL,
            reference_name TEXT NOT NULL,
            relationship TEXT,
            answers_json TEXT,
            additional_comments TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (candidate_id) REFERENCES candidates (id)
        )
    """)

    # 6. Create Settings Table
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        )
    """)

    # Ensure auto_sync_enabled defaults to 'true'
    cursor.execute("INSERT OR IGNORE INTO settings (key, value) VALUES ('auto_sync_enabled', 'true')")

    conn.commit()
    conn.close()

def get_setting(key: str, default: str = "") -> str:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT value FROM settings WHERE key = ?", (key,))
    row = cursor.fetchone()
    conn.close()
    return row["value"] if row else default

def set_setting(key: str, value: str):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)", (key, value))
    conn.commit()
    conn.close()

def save_candidate_evaluation(
    candidate_name: str,
    candidate_email: str,
    contact_number: str,
    birthday: str,
    years_of_experience: float,
    position_applied: str,
    resume_filename: str,
    resume_text: str,
    evaluation_result: Dict[str, Any],
    expected_salary: str = ""
) -> int:
    """Saves candidate profile, expected salary, and evaluation results to SQLite."""
    conn = get_db_connection()
    cursor = conn.cursor()

    eval_data = evaluation_result.get("evaluation", {})
    action_data = evaluation_result.get("action_taken", {})
    decision = eval_data.get("decision", "DISQUALIFIED")
    
    initial_status = action_data.get("status_updated", "SCREENING_REJECTED")
    initial_interview_status = "PENDING" if decision == "QUALIFIED" else "N/A"

    cursor.execute("""
        INSERT INTO candidates (
            candidate_name,
            candidate_email,
            contact_number,
            birthday,
            years_of_experience,
            position_applied,
            expected_salary,
            resume_filename,
            resume_text,
            hard_skills_score,
            experience_score,
            education_score,
            form_alignment_score,
            total_score,
            decision,
            strengths_json,
            gaps_json,
            status,
            interview_status,
            interview_notes,
            meet_details_json,
            email_draft_json,
            full_evaluation_json,
            synced_to_sheets
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    """, (
        candidate_name,
        candidate_email,
        contact_number,
        birthday,
        years_of_experience,
        position_applied,
        expected_salary or "Not Specified",
        resume_filename,
        resume_text,
        eval_data.get("hard_skills_score", 0),
        eval_data.get("experience_score", 0),
        eval_data.get("education_score", 0),
        eval_data.get("form_alignment_score", 0),
        eval_data.get("total_score", 0),
        decision,
        json.dumps(eval_data.get("strengths", [])),
        json.dumps(eval_data.get("red_flags_or_gaps", [])),
        initial_status,
        initial_interview_status,
        "",
        json.dumps(action_data.get("google_meet_details")),
        json.dumps(action_data.get("email_draft")),
        json.dumps(evaluation_result)
    ))

    candidate_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return candidate_id

def update_candidate_interview_status(candidate_id: int, interview_status: str, new_status: str, notes: str = "") -> Optional[Dict[str, Any]]:
    """
    Updates candidate interview outcome (PASSED / FAILED / PENDING) and pipeline status (e.g. FOR_ASSESSMENT).
    """
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute("""
        UPDATE candidates 
        SET interview_status = ?, status = ?, interview_notes = ? 
        WHERE id = ?
    """, (interview_status, new_status, notes, candidate_id))
    
    conn.commit()
    conn.close()
    return get_candidate_by_id(candidate_id)

def mark_candidate_synced(candidate_id: int):
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("UPDATE candidates SET synced_to_sheets = 1 WHERE id = ?", (candidate_id,))
        conn.commit()
    except Exception:
        pass
    finally:
        conn.close()

def get_all_candidates() -> List[Dict[str, Any]]:
    """Retrieves all candidates ordered by latest submission."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM candidates ORDER BY id DESC")
    rows = cursor.fetchall()
    
    candidates = []
    for row in rows:
        c = dict(row)
        try:
            c["strengths"] = json.loads(c.get("strengths_json") or "[]")
            c["gaps"] = json.loads(c.get("gaps_json") or "[]")
            c["meet_details"] = json.loads(c.get("meet_details_json") or "null")
            c["email_draft"] = json.loads(c.get("email_draft_json") or "null")
            c["full_evaluation"] = json.loads(c.get("full_evaluation_json") or "{}")
        except Exception:
            pass
        candidates.append(c)
    
    conn.close()
    return candidates

def get_candidate_by_id(candidate_id: int) -> Optional[Dict[str, Any]]:
    """Retrieves a single candidate by ID."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM candidates WHERE id = ?", (candidate_id,))
    row = cursor.fetchone()
    if not row:
        conn.close()
        return None
    
    c = dict(row)
    try:
        c["strengths"] = json.loads(c.get("strengths_json") or "[]")
        c["gaps"] = json.loads(c.get("gaps_json") or "[]")
        c["meet_details"] = json.loads(c.get("meet_details_json") or "null")
        c["email_draft"] = json.loads(c.get("email_draft_json") or "null")
        c["full_evaluation"] = json.loads(c.get("full_evaluation_json") or "{}")
    except Exception:
        pass

    conn.close()
    return c

def save_assessment_submission(
    candidate_name: str,
    candidate_email: str,
    role_slug: str,
    role_title: str,
    total_questions: int,
    correct_count: int,
    score_percentage: float,
    status: str,
    answers: Dict[str, str],
    breakdown: List[Dict[str, Any]],
    candidate_id: Optional[int] = None
) -> int:
    """Saves candidate assessment test result to SQLite."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # If candidate_id is not provided, try to find candidate by email
    if not candidate_id and candidate_email:
        cursor.execute("SELECT id FROM candidates WHERE candidate_email = ? ORDER BY id DESC LIMIT 1", (candidate_email,))
        row = cursor.fetchone()
        if row:
            candidate_id = row["id"]

    cursor.execute("""
        INSERT INTO candidate_assessments (
            candidate_id,
            candidate_name,
            candidate_email,
            role_slug,
            role_title,
            total_questions,
            correct_count,
            score_percentage,
            status,
            answers_json,
            breakdown_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        candidate_id,
        candidate_name,
        candidate_email,
        role_slug,
        role_title,
        total_questions,
        correct_count,
        score_percentage,
        status,
        json.dumps(answers),
        json.dumps(breakdown)
    ))
    
    assessment_id = cursor.lastrowid
    
    # Also update candidate table if candidate exists
    if candidate_id:
        try:
            new_notes = f"Assessment ({role_title}): {correct_count}/{total_questions} ({score_percentage}%) - {status}"
            new_cand_status = "FOR_BACKGROUND_CHECK" if status == "PASSED" else "ASSESSMENT_FAILED"
            cursor.execute("""
                UPDATE candidates
                SET status = ?,
                    interview_notes = CASE 
                        WHEN interview_notes IS NULL OR interview_notes = '' THEN ? 
                        ELSE interview_notes || ' | ' || ? 
                    END
                WHERE id = ?
            """, (new_cand_status, new_notes, new_notes, candidate_id))
        except Exception:
            pass
            
    conn.commit()
    conn.close()
    return assessment_id

def get_all_assessments() -> List[Dict[str, Any]]:
    """Retrieves all assessment submissions."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM candidate_assessments ORDER BY id DESC")
    rows = cursor.fetchall()
    
    assessments = []
    for row in rows:
        a = dict(row)
        try:
            a["answers"] = json.loads(a.get("answers_json") or "{}")
            a["breakdown"] = json.loads(a.get("breakdown_json") or "[]")
        except Exception:
            pass
        assessments.append(a)
        
    conn.close()
    return assessments

def verify_assessment_access(
    identifier: str,
    email: Optional[str] = None,
    role_slug: Optional[str] = None
) -> Dict[str, Any]:
    """
    Validates candidate credentials prior to unlocking examination questions.
    Enforces single-attempt policy and prevents unauthorized question bank leakage.
    """
    import re
    conn = get_db_connection()
    cursor = conn.cursor()

    cleaned_id = identifier.strip() if identifier else ""
    cleaned_email = email.strip().lower() if email else ""

    # Parse numeric ID from "VIR-APP-8", "#VIR-APP-8", "APP-8", "8"
    parsed_id = None
    match = re.search(r'\d+', cleaned_id)
    if match:
        try:
            parsed_id = int(match.group())
        except Exception:
            pass

    # Look up candidate
    candidate = None
    if parsed_id and cleaned_email:
        cursor.execute("SELECT * FROM candidates WHERE id = ? AND LOWER(candidate_email) = ?", (parsed_id, cleaned_email))
        row = cursor.fetchone()
        if row:
            candidate = dict(row)

    if not candidate and parsed_id:
        cursor.execute("SELECT * FROM candidates WHERE id = ?", (parsed_id,))
        row = cursor.fetchone()
        if row:
            candidate = dict(row)

    if not candidate and cleaned_email:
        cursor.execute("SELECT * FROM candidates WHERE LOWER(candidate_email) = ?", (cleaned_email,))
        row = cursor.fetchone()
        if row:
            candidate = dict(row)

    if not candidate and cleaned_id and "@" in cleaned_id:
        cursor.execute("SELECT * FROM candidates WHERE LOWER(candidate_email) = ?", (cleaned_id.lower(),))
        row = cursor.fetchone()
        if row:
            candidate = dict(row)

    if not candidate:
        conn.close()
        return {
            "allowed": False,
            "reason": "NOT_FOUND",
            "message": "Invalid Application Reference ID or Email. Please check your credentials or contact HR."
        }

    # Verify if email was provided and matches
    if cleaned_email and candidate["candidate_email"].lower() != cleaned_email:
        conn.close()
        return {
            "allowed": False,
            "reason": "EMAIL_MISMATCH",
            "message": "The provided email does not match the Application Reference ID."
        }

    # Check if candidate has already completed an assessment
    cursor.execute("""
        SELECT * FROM candidate_assessments 
        WHERE candidate_id = ? OR LOWER(candidate_email) = ? 
        ORDER BY id DESC LIMIT 1
    """, (candidate["id"], candidate["candidate_email"].lower()))
    exam_row = cursor.fetchone()

    if exam_row:
        prev_exam = dict(exam_row)
        conn.close()
        return {
            "allowed": False,
            "reason": "ALREADY_COMPLETED",
            "message": f"You have already completed this technical assessment on {prev_exam.get('created_at', 'prior date')}. Final Score: {prev_exam.get('score_percentage', 0)}% ({prev_exam.get('status', 'EVALUATED')}). Retakes are strictly prohibited to maintain assessment integrity.",
            "candidate_id": candidate["id"],
            "candidate_name": candidate["candidate_name"],
            "candidate_email": candidate["candidate_email"],
            "score_percentage": prev_exam.get("score_percentage", 0),
            "exam_status": prev_exam.get("status", ""),
            "created_at": prev_exam.get("created_at", "")
        }

    # Check candidate qualification stage
    cand_status = (candidate.get("status") or "").upper()
    if cand_status in ["DISQUALIFIED", "SCREENING_REJECTED", "INTERVIEW_FAILED"]:
        conn.close()
        return {
            "allowed": False,
            "reason": "INELIGIBLE",
            "message": "Your application profile is not eligible to take this technical assessment.",
            "candidate_id": candidate["id"]
        }

    # Map candidate applied position to role_slug
    role_mapping = {
        "data engineer": "data-engineer",
        "ai specialist": "ai-specialist",
        "data analyst": "data-analyst",
        "virtual assistant": "virtual-assistant",
        "bookkeeping": "bookkeeping"
    }
    pos = (candidate.get("position_applied") or "").strip().lower()
    mapped_slug = role_mapping.get(pos, "data-engineer")

    conn.close()
    return {
        "allowed": True,
        "reason": "AUTHORIZED",
        "message": f"Authentication successful. Welcome {candidate['candidate_name']}.",
        "candidate_id": candidate["id"],
        "candidate_name": candidate["candidate_name"],
        "candidate_email": candidate["candidate_email"],
        "position_applied": candidate["position_applied"],
        "role_slug": mapped_slug,
        "application_id": f"VIR-APP-{candidate['id']}"
    }

def save_background_check(
    candidate_id: Optional[int],
    candidate_name: str,
    candidate_email: str,
    position_applied: str,
    candidate_phone: str,
    references: List[Dict[str, Any]]
) -> int:
    """Saves background check character references to SQLite and updates candidate status."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # Intelligently resolve candidate_id if missing
    if not candidate_id and candidate_email:
        cursor.execute("SELECT id FROM candidates WHERE LOWER(TRIM(candidate_email)) = LOWER(TRIM(?)) ORDER BY id DESC LIMIT 1", (candidate_email,))
        row = cursor.fetchone()
        if row:
            candidate_id = row[0]

    if not candidate_id and candidate_name:
        cursor.execute("SELECT id FROM candidates WHERE LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) ORDER BY id DESC LIMIT 1", (candidate_name,))
        row = cursor.fetchone()
        if row:
            candidate_id = row[0]

    cursor.execute("""
        INSERT INTO background_checks (
            candidate_id,
            candidate_name,
            candidate_email,
            position_applied,
            candidate_phone,
            references_json,
            status
        ) VALUES (?, ?, ?, ?, ?, ?, 'IN_PROGRESS')
    """, (
        candidate_id,
        candidate_name,
        candidate_email,
        position_applied,
        candidate_phone,
        json.dumps(references)
    ))
    bg_id = cursor.lastrowid
    
    if candidate_id:
        try:
            notes = f"Background Check Initiated with {len(references)} character references."
            cursor.execute("""
                UPDATE candidates
                SET status = 'BACKGROUND_CHECK_IN_PROGRESS',
                    interview_notes = CASE 
                        WHEN interview_notes IS NULL OR interview_notes = '' THEN ? 
                        ELSE interview_notes || ' | ' || ? 
                    END
                WHERE id = ?
            """, (notes, notes, candidate_id))
        except Exception:
            pass

    conn.commit()
    conn.close()
    return bg_id

def save_reference_feedback(
    candidate_id: Optional[int],
    candidate_name: str,
    reference_name: str,
    relationship: str,
    answers: Dict[str, Any],
    additional_comments: str
) -> int:
    """Saves completed reference feedback questionnaire response and advances candidate stage."""
    conn = get_db_connection()
    cursor = conn.cursor()

    # Intelligently resolve candidate_id if missing
    if not candidate_id and candidate_name:
        cursor.execute("SELECT id FROM candidates WHERE LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) ORDER BY id DESC LIMIT 1", (candidate_name,))
        row = cursor.fetchone()
        if row:
            candidate_id = row[0]
        else:
            # Check in background_checks table
            cursor.execute("SELECT candidate_id FROM background_checks WHERE LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) AND candidate_id IS NOT NULL ORDER BY id DESC LIMIT 1", (candidate_name,))
            bg_row = cursor.fetchone()
            if bg_row and bg_row[0]:
                candidate_id = bg_row[0]

    cursor.execute("""
        INSERT INTO reference_feedbacks (
            candidate_id,
            candidate_name,
            reference_name,
            relationship,
            answers_json,
            additional_comments
        ) VALUES (?, ?, ?, ?, ?, ?)
    """, (
        candidate_id,
        candidate_name,
        reference_name,
        relationship,
        json.dumps(answers),
        additional_comments
    ))
    ref_feedback_id = cursor.lastrowid

    # Check total reference feedbacks received for this candidate
    ref_count = 1
    try:
        if candidate_id:
            cursor.execute("SELECT COUNT(*) FROM reference_feedbacks WHERE candidate_id = ? OR LOWER(TRIM(candidate_name)) = LOWER(TRIM(?))", (candidate_id, candidate_name))
        else:
            cursor.execute("SELECT COUNT(*) FROM reference_feedbacks WHERE LOWER(TRIM(candidate_name)) = LOWER(TRIM(?))", (candidate_name,))
        
        count_row = cursor.fetchone()
        if count_row:
            ref_count = count_row[0]
        
        if ref_count >= 2:
            new_status = "BG_CHECK_COMPLETED"
            bg_status = "COMPLETED"
            status_note = f"Background Check COMPLETED ({ref_count}/2 References Received). Ready for Final Hiring Decision."
        else:
            new_status = "BG_CHECK_1_OF_2"
            bg_status = "PARTIAL_1_OF_2"
            status_note = f"Background Check Movement: 1/2 References Received (from {reference_name})."
            
        if candidate_id:
            cursor.execute("""
                UPDATE candidates
                SET status = ?,
                    interview_notes = CASE 
                        WHEN interview_notes IS NULL OR interview_notes = '' THEN ? 
                        ELSE interview_notes || ' | ' || ? 
                    END
                WHERE id = ?
            """, (new_status, status_note, status_note, candidate_id))

            cursor.execute("UPDATE background_checks SET status = ? WHERE candidate_id = ?", (bg_status, candidate_id))
        elif candidate_name:
            cursor.execute("""
                UPDATE candidates
                SET status = ?,
                    interview_notes = CASE 
                        WHEN interview_notes IS NULL OR interview_notes = '' THEN ? 
                        ELSE interview_notes || ' | ' || ? 
                    END
                WHERE LOWER(TRIM(candidate_name)) = LOWER(TRIM(?))
            """, (new_status, status_note, status_note, candidate_name))

            cursor.execute("UPDATE background_checks SET status = ? WHERE LOWER(TRIM(candidate_name)) = LOWER(TRIM(?))", (bg_status, candidate_name))
    except Exception:
        pass

    conn.commit()
    conn.close()
    return ref_feedback_id

def get_all_background_checks() -> List[Dict[str, Any]]:
    """Retrieves all background check submissions."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM background_checks ORDER BY id DESC")
    rows = cursor.fetchall()
    results = []
    for r in rows:
        d = dict(r)
        try:
            d["references"] = json.loads(d.get("references_json") or "[]")
        except Exception:
            pass
        results.append(d)
    conn.close()
    return results

def get_candidate_reference_feedbacks(candidate_id: int) -> List[Dict[str, Any]]:
    """Retrieves all submitted reference questionnaires for a candidate."""
    candidate = get_candidate_by_id(candidate_id)
    cand_name = candidate["candidate_name"] if candidate else ""

    conn = get_db_connection()
    cursor = conn.cursor()
    if cand_name:
        cursor.execute("SELECT * FROM reference_feedbacks WHERE candidate_id = ? OR LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) ORDER BY id ASC", (candidate_id, cand_name))
    else:
        cursor.execute("SELECT * FROM reference_feedbacks WHERE candidate_id = ? ORDER BY id ASC", (candidate_id,))
    rows = cursor.fetchall()
    feedbacks = []
    for r in rows:
        d = dict(r)
        try:
            d["answers"] = json.loads(d.get("answers_json") or "{}")
        except Exception:
            d["answers"] = {}
        feedbacks.append(d)
    conn.close()
    return feedbacks

def update_candidate_final_decision(candidate_id: int, decision: str, notes: Optional[str] = "") -> Dict[str, Any]:
    """Updates candidate status to HIRED, ONBOARDED, or REJECTED with notes."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    dec_upper = decision.upper().strip()
    if dec_upper in ["ONBOARD", "ONBOARDED", "COMPLETE_ONBOARDING"]:
        final_status = "ONBOARDED"
    elif dec_upper in ["HIRE", "HIRED", "READY_FOR_ONBOARDING", "ACCEPT"]:
        final_status = "HIRED"
    else:
        final_status = "REJECTED_POST_BG_CHECK"
        
    decision_text = f"Final Executive Decision: {final_status}. Notes: {notes or 'No additional notes.'}"
    
    cursor.execute("""
        UPDATE candidates
        SET status = ?,
            interview_notes = CASE 
                WHEN interview_notes IS NULL OR interview_notes = '' THEN ? 
                ELSE interview_notes || ' | ' || ? 
            END
        WHERE id = ?
    """, (final_status, decision_text, decision_text, candidate_id))
    conn.commit()
    conn.close()
    
    return get_candidate_by_id(candidate_id)

def get_candidate_dossier(candidate_id: int) -> Optional[Dict[str, Any]]:
    """
    Builds the comprehensive 4-stage recruitment dossier for a candidate.
    Used by the Final Executive Decision modal.
    """
    candidate = get_candidate_by_id(candidate_id)
    if not candidate:
        return None
        
    cand_name = candidate.get("candidate_name", "")
    cand_email = candidate.get("candidate_email", "")

    conn = get_db_connection()
    cursor = conn.cursor()
    
    # 1. Fetch Assessment Attempts
    cursor.execute("SELECT * FROM candidate_assessments WHERE candidate_id = ? OR LOWER(TRIM(candidate_email)) = LOWER(TRIM(?)) OR LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) ORDER BY id DESC LIMIT 1", (candidate_id, cand_email, cand_name))
    ass_row = cursor.fetchone()
    assessment_data = None
    if ass_row:
        assessment_data = dict(ass_row)
        try:
            assessment_data["breakdown"] = json.loads(assessment_data.get("breakdown_json") or "[]")
        except Exception:
            assessment_data["breakdown"] = []
            
    # 2. Fetch Background Check Record
    cursor.execute("SELECT * FROM background_checks WHERE candidate_id = ? OR LOWER(TRIM(candidate_email)) = LOWER(TRIM(?)) OR LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) ORDER BY id DESC LIMIT 1", (candidate_id, cand_email, cand_name))
    bg_row = cursor.fetchone()
    bg_data = None
    if bg_row:
        bg_data = dict(bg_row)
        try:
            bg_data["references"] = json.loads(bg_data.get("references_json") or "[]")
        except Exception:
            bg_data["references"] = []
            
    # 3. Fetch Reference Feedbacks
    cursor.execute("SELECT * FROM reference_feedbacks WHERE candidate_id = ? OR LOWER(TRIM(candidate_name)) = LOWER(TRIM(?)) ORDER BY id ASC", (candidate_id, cand_name))
    ref_rows = cursor.fetchall()
    feedbacks = []
    for r in ref_rows:
        d = dict(r)
        try:
            d["answers"] = json.loads(d.get("answers_json") or "{}")
        except Exception:
            d["answers"] = {}
        feedbacks.append(d)
        
    conn.close()
    
    # Analyze Stage Completion
    interview_status = (candidate.get("interview_status") or "").upper()
    interview_passed = interview_status == "PASSED"
    
    ass_score = assessment_data.get("score_percentage", 0) if assessment_data else 0
    ass_status = (assessment_data.get("status") or "").upper() if assessment_data else ""
    assessment_passed = ass_score >= 70.0 or ass_status == "PASSED"
    
    ref_count = len(feedbacks)
    bg_submitted = bool(bg_data and len(bg_data.get("references", [])) >= 1) or ref_count >= 1
    bg_completed = ref_count >= 2
    
    is_ready_for_final_decision = bool(interview_passed and assessment_passed and bg_completed)
    
    # Synthesize AI Executive Summary
    summary_bullets = []
    summary_bullets.append(f"• Stage 1 (Screening): Evaluated as {candidate.get('decision', 'QUALIFIED')} with an initial alignment score of {candidate.get('total_score', 0)}%.")
    summary_bullets.append(f"• Stage 2 (Interview): Panel interview outcome marked as {interview_status or 'PENDING'}.")
    if assessment_data:
        summary_bullets.append(f"• Stage 3 (Assessment): Scored {ass_score}% ({assessment_data.get('correct_count', 0)}/{assessment_data.get('total_questions', 30)} correct) on {assessment_data.get('role_title', 'Technical Exam')}.")
    else:
        summary_bullets.append("• Stage 3 (Assessment): No technical assessment recorded.")
        
    if bg_completed:
        summary_bullets.append(f"• Stage 4 (Background Check): Both {ref_count}/2 professional references responded with verified evaluations.")
    elif ref_count == 1:
        summary_bullets.append("• Stage 4 (Background Check): Movement detected! 1 of 2 references has submitted questionnaire. Awaiting 2nd reference.")
    elif bg_submitted:
        summary_bullets.append(f"• Stage 4 (Background Check): {len(bg_data.get('references', []))} character references provided by candidate. Questionnaire surveys dispatched.")
    else:
        summary_bullets.append("• Stage 4 (Background Check): Awaiting character reference submission.")
        
    current_status = candidate.get("status", "")
    
    return {
        "candidate": candidate,
        "assessment": assessment_data,
        "background_check": bg_data,
        "reference_feedbacks": feedbacks,
        "references_count": ref_count,
        "stages": {
            "screening_passed": candidate.get("decision", "").upper() == "QUALIFIED",
            "interview_passed": interview_passed,
            "assessment_passed": assessment_passed,
            "bg_submitted": bg_submitted,
            "bg_completed": bg_completed,
            "is_ready_for_final_decision": is_ready_for_final_decision
        },
        "executive_summary": "\n".join(summary_bullets),
        "current_status": current_status,
        "is_hired": current_status in ["HIRED", "READY_FOR_ONBOARDING", "ONBOARDED"],
        "is_onboarded": current_status == "ONBOARDED",
        "is_rejected": current_status in ["REJECTED", "REJECTED_POST_BG_CHECK", "DISQUALIFIED"]
    }



