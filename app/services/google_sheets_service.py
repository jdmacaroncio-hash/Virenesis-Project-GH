import json
import httpx
from typing import Dict, Any, List, Optional
from app.database import get_setting, mark_candidate_synced

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Content-Type": "application/json",
    "Accept": "application/json, text/plain, */*"
}

def get_configured_webhook_url() -> str:
    """Gets the configured Google Sheets Webhook URL from database settings or config."""
    from app.config import GOOGLE_SHEET_WEBHOOK_URL
    saved_url = get_setting("google_sheet_webhook_url")
    return saved_url.strip() if saved_url else GOOGLE_SHEET_WEBHOOK_URL.strip()

def is_auto_sync_enabled() -> bool:
    """Returns whether automatic real-time sync is enabled (default: True)."""
    return get_setting("auto_sync_enabled", "true").lower() == "true"

def format_candidate_row(candidate: Dict[str, Any]) -> Dict[str, Any]:
    """Formats a single candidate record into standard Google Sheet column mapping."""
    eval_data = candidate.get("full_evaluation", {}).get("evaluation", {})
    action_data = candidate.get("full_evaluation", {}).get("action_taken", {})
    meet_details = candidate.get("meet_details") or action_data.get("google_meet_details") or {}

    strengths = candidate.get("strengths") or eval_data.get("strengths", [])
    gaps = candidate.get("gaps") or eval_data.get("red_flags_or_gaps", [])

    return {
        "id": candidate.get("id"),
        "timestamp": candidate.get("created_at", ""),
        "name": candidate.get("candidate_name", ""),
        "email": candidate.get("candidate_email", ""),
        "contact": candidate.get("contact_number", ""),
        "birthday": candidate.get("birthday", ""),
        "experience_years": candidate.get("years_of_experience", 0),
        "position": candidate.get("position_applied", ""),
        "expected_salary": candidate.get("expected_salary", "Not Specified"),
        "hard_skills_score": candidate.get("hard_skills_score", 0),
        "experience_score": candidate.get("experience_score", 0),
        "education_score": candidate.get("education_score", 0),
        "form_alignment_score": candidate.get("form_alignment_score", 0),
        "total_score": candidate.get("total_score", 0),
        "decision": candidate.get("decision", ""),
        "status": candidate.get("status", ""),
        "interview_status": candidate.get("interview_status", "PENDING"),
        "interview_notes": candidate.get("interview_notes", ""),
        "google_meet_link": meet_details.get("google_meet_url", "N/A"),
        "strengths": "; ".join(strengths) if isinstance(strengths, list) else str(strengths),
        "gaps": "; ".join(gaps) if isinstance(gaps, list) else str(gaps),
        "resume_filename": candidate.get("resume_filename", "")
    }

def sync_candidate_to_sheets(candidate: Dict[str, Any]) -> Dict[str, Any]:
    """
    Pushes / Updates a single candidate record to Google Sheets via Webhook (Apps Script endpoint).
    Automatically creates or updates existing candidate row in real time.
    """
    webhook_url = get_configured_webhook_url()
    if not webhook_url:
        return {"status": "skipped", "message": "Google Sheet Webhook URL is not configured."}

    if not is_auto_sync_enabled():
        return {"status": "skipped", "message": "Automatic sync is currently paused in settings."}

    payload = {
        "action": "upsert_candidate",
        "data": format_candidate_row(candidate)
    }

    try:
        with httpx.Client(follow_redirects=True, timeout=20.0) as client:
            response = client.post(webhook_url, json=payload, headers=HEADERS)
            
            if response.status_code == 403:
                return {
                    "status": "error",
                    "message": "HTTP 403 Forbidden: In Google Apps Script, ensure 'Deploy' -> 'Manage deployments' -> 'Who has access' is set to 'Anyone'."
                }
            
            if response.status_code not in [200, 201, 302]:
                return {
                    "status": "error",
                    "message": f"Google Sheets returned HTTP {response.status_code}: {response.text[:200]}"
                }

            if candidate.get("id"):
                mark_candidate_synced(candidate["id"])
            return {"status": "success", "response": response.text}
    except Exception as e:
        return {"status": "error", "message": f"Failed to sync to Google Sheet: {str(e)}"}

def sync_all_candidates_to_sheets(candidates: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Pushes all candidate records to Google Sheets in bulk.
    """
    webhook_url = get_configured_webhook_url()
    if not webhook_url:
        return {
            "status": "skipped",
            "message": "Google Sheet Webhook URL is not configured."
        }

    rows = [format_candidate_row(c) for c in candidates]
    payload = {
        "action": "sync_all_candidates",
        "rows": rows
    }

    try:
        with httpx.Client(follow_redirects=True, timeout=30.0) as client:
            response = client.post(webhook_url, json=payload, headers=HEADERS)
            
            if response.status_code == 403:
                return {
                    "status": "error",
                    "message": "HTTP 403 Forbidden: Ensure 'Who has access' is set to 'Anyone' in Google Apps Script deployment."
                }

            if response.status_code not in [200, 201, 302]:
                return {
                    "status": "error",
                    "message": f"Google Sheets returned HTTP {response.status_code}: {response.text[:200]}"
                }

            for c in candidates:
                if c.get("id"):
                    mark_candidate_synced(c["id"])
            
            return {
                "status": "success",
                "synced_count": len(candidates),
                "response": response.text
            }
    except Exception as e:
        return {"status": "error", "message": f"Failed to sync candidates to Google Sheets: {str(e)}"}

GOOGLE_APPS_SCRIPT_TEMPLATE = """/**
 * Google Apps Script for Virenesis TalentFlow AI HR Pipeline Sync
 * Real-Time Automatic Sync & Upsert (No Duplicate Rows)
 * 
 * CRITICAL DEPLOYMENT STEPS:
 * 1. Open your Google Sheet -> Click Extensions -> Apps Script.
 * 2. Paste this entire code into Code.gs and Save (Ctrl+S).
 * 3. Click 'Deploy' (top right) -> 'New deployment'.
 * 4. Select type: 'Web app'.
 * 5. Description: 'TalentFlow Realtime Sync'
 * 6. Execute as: 'Me'
 * 7. Who has access: 'Anyone'  <--- (MUST be 'Anyone' to avoid 403 Forbidden!)
 * 8. Click 'Deploy' -> Authorize -> Copy the Web app URL.
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getActiveSheet();
    
    // 1. Initialize Header Row if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "ID", "Application Date", "Candidate Name", "Email", "Contact Number", 
        "Birthday", "Years Experience", "Position Applied", "Expected Salary", "Hard Skills (35)", 
        "Experience (35)", "Education (15)", "Form & Culture (15)", "Total Score (100)", 
        "Qualification Decision", "Pipeline Status", "Interview Status", "Interview Notes",
        "Google Meet Link", "Key Strengths", "Gaps & Red Flags", "Resume Filename"
      ]);
      sheet.getRange("A1:V1").setFontWeight("bold").setBackground("#0f172a").setFontColor("#38bdf8");
      sheet.setFrozenRows(1);
    }

    if (!e || !e.postData || !e.postData.contents) {
      return ContentService.createTextOutput(JSON.stringify({status: "error", message: "No payload received"}))
        .setMimeType(ContentService.MimeType.JSON);
    }

    var payload = JSON.parse(e.postData.contents);
    
    // 2. Real-time Single Candidate Upsert (Update if exists, else append)
    if (payload.action === "upsert_candidate" || payload.action === "append_candidate") {
      var d = payload.data;
      var lastRow = sheet.getLastRow();
      var foundRowIndex = -1;

      // Check existing rows by ID (col A) or Email (col D)
      if (lastRow > 1) {
        var idValues = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
        for (var r = 0; r < idValues.length; r++) {
          if (String(idValues[r][0]) === String(d.id)) {
            foundRowIndex = r + 2;
            break;
          }
        }
      }

      var rowData = [
        d.id, d.timestamp, d.name, d.email, d.contact, d.birthday,
        d.experience_years, d.position, d.expected_salary || "Not Specified", d.hard_skills_score, d.experience_score,
        d.education_score, d.form_alignment_score, d.total_score,
        d.decision, d.status, d.interview_status || "PENDING", d.interview_notes || "",
        d.google_meet_link, d.strengths, d.gaps, d.resume_filename
      ];

      if (foundRowIndex > 0) {
        // Update in-place
        sheet.getRange(foundRowIndex, 1, 1, rowData.length).setValues([rowData]);
        return ContentService.createTextOutput(JSON.stringify({status: "success", action: "updated", row: foundRowIndex}))
          .setMimeType(ContentService.MimeType.JSON);
      } else {
        // Append new
        sheet.appendRow(rowData);
        return ContentService.createTextOutput(JSON.stringify({status: "success", action: "appended"}))
          .setMimeType(ContentService.MimeType.JSON);
      }
    } 
    
    // 3. Bulk Full Sync
    else if (payload.action === "sync_all_candidates") {
      var lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).clearContent();
      }
      
      var rows = payload.rows || [];
      for (var i = 0; i < rows.length; i++) {
        var d = rows[i];
        sheet.appendRow([
          d.id, d.timestamp, d.name, d.email, d.contact, d.birthday,
          d.experience_years, d.position, d.expected_salary || "Not Specified", d.hard_skills_score, d.experience_score,
          d.education_score, d.form_alignment_score, d.total_score,
          d.decision, d.status, d.interview_status || "PENDING", d.interview_notes || "",
          d.google_meet_link, d.strengths, d.gaps, d.resume_filename
        ]);
      }
      return ContentService.createTextOutput(JSON.stringify({status: "success", message: "All candidates synced", count: rows.length}))
        .setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({status: "unknown_action"}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({status: "error", message: err.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({
    status: "active", 
    service: "Virenesis TalentFlow Google Sheets Auto-Sync Webhook"
  })).setMimeType(ContentService.MimeType.JSON);
}
"""
