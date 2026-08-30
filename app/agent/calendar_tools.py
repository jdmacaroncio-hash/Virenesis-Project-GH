import uuid
import datetime
from typing import Dict, List, Any
from app.config import COMPANY_NAME, DEFAULT_INTERVIEWER_EMAIL, DEFAULT_MEET_DURATION_MINUTES

def generate_meet_slot_options(base_date: datetime.date = None) -> List[Dict[str, str]]:
    """Generate realistic next-business-day interview time slot options."""
    if not base_date:
        base_date = datetime.date.today()
    
    # Calculate next business days (Monday-Friday)
    slots = []
    current = base_date + datetime.timedelta(days=1)
    day_count = 0
    
    time_presets = [
        ("10:00 AM", "10:45 AM", "10:00:00", "10:45:00"),
        ("02:00 PM", "02:45 PM", "14:00:00", "14:45:00"),
        ("04:30 PM", "05:15 PM", "16:30:00", "17:15:00")
    ]
    
    while len(slots) < 3 and day_count < 7:
        if current.weekday() < 5:  # Monday to Friday
            date_str = current.strftime("%A, %B %d, %Y")
            iso_date = current.isoformat()
            preset = time_presets[len(slots) % len(time_presets)]
            slots.append({
                "label": f"{date_str} at {preset[0]} (PHT/UTC+8)",
                "start_iso": f"{iso_date}T{preset[2]}+08:00",
                "end_iso": f"{iso_date}T{preset[3]}+08:00",
                "display_time": preset[0]
            })
        current += datetime.timedelta(days=1)
        day_count += 1
        
    return slots

def create_google_meet_payload(
    candidate_name: str,
    candidate_email: str,
    position_applied: str,
    interviewer_email: str = DEFAULT_INTERVIEWER_EMAIL,
    duration_minutes: int = DEFAULT_MEET_DURATION_MINUTES
) -> Dict[str, Any]:
    """
    Constructs the standard Google Calendar & Google Meet API event payload.
    """
    meet_code = f"meet.google.com/vrn-{uuid.uuid4().hex[:3]}-{uuid.uuid4().hex[:4]}"
    slots = generate_meet_slot_options()
    
    primary_slot = slots[0] if slots else {
        "label": "Tomorrow at 10:00 AM",
        "start_iso": (datetime.datetime.now() + datetime.timedelta(days=1)).isoformat(),
        "end_iso": (datetime.datetime.now() + datetime.timedelta(days=1, minutes=duration_minutes)).isoformat()
    }

    return {
        "event_summary": f"Technical Screening Interview: {candidate_name} - {position_applied} ({COMPANY_NAME})",
        "interviewer_email": interviewer_email,
        "candidate_email": candidate_email,
        "duration_minutes": duration_minutes,
        "google_meet_url": f"https://{meet_code}",
        "time_slot_options": slots,
        "primary_slot": primary_slot,
        "conference_solution": {
            "key": {"type": "hangoutsMeet"},
            "name": "Google Meet",
            "entryPoints": [
                {
                    "entryPointType": "video",
                    "uri": f"https://{meet_code}",
                    "label": f"{meet_code}"
                }
            ]
        },
        "status": "confirmed"
    }

def generate_qualification_email(
    candidate_name: str,
    candidate_email: str,
    position_applied: str,
    meet_payload: Dict[str, Any]
) -> Dict[str, str]:
    """Drafts an engaging, professional interview invitation email with Google Meet details."""
    first_name = candidate_name.split()[0] if candidate_name else "Candidate"
    slots_text = "\n".join([f"  • Option {idx+1}: {slot['label']}" for idx, slot in enumerate(meet_payload.get("time_slot_options", []))])
    meet_url = meet_payload.get("google_meet_url", "https://meet.google.com/vrn-rec-meet")
    duration = meet_payload.get("duration_minutes", 45)

    body = f"""Hi {first_name},

Thank you for your application for the {position_applied} position at {COMPANY_NAME}!

Our AI Talent Screening team reviewed your background and resume, and we were very impressed by your technical qualifications and experience. We would love to invite you to a {duration}-minute technical screening conversation.

Meeting Details:
• Format: Video Conference via Google Meet
• Link: {meet_url}
• Duration: {duration} minutes

Proposed Time Slots:
{slots_text}

Preparation Instructions:
1. Please confirm which time slot works best for you by replying to this email.
2. Be prepared to discuss your past projects, architecture decisions, and problem-solving methodologies.
3. Ensure you have a quiet workspace and a stable internet connection with camera/mic ready.

We look forward to meeting you!

Warm regards,
Recruitment & Talent Operations
{COMPANY_NAME}
{DEFAULT_INTERVIEWER_EMAIL}
"""
    return {
        "to": candidate_email,
        "subject": f"Interview Invitation: {position_applied} with {COMPANY_NAME}",
        "body": body
    }

def generate_rejection_email(
    candidate_name: str,
    candidate_email: str,
    position_applied: str,
    reasons: List[str]
) -> Dict[str, str]:
    """Drafts an empathetic, constructive rejection email for candidates."""
    first_name = candidate_name.split()[0] if candidate_name else "Candidate"
    feedback_points = "\n".join([f"  • {r}" for r in reasons]) if reasons else "  • Requirements gap in specialized tooling / required years of experience"

    body = f"""Hi {first_name},

Thank you for taking the time to apply for the {position_applied} position at {COMPANY_NAME}. We appreciate your interest in joining our team and the effort you put into your application.

After a thorough review of your profile and background against our current mandatory requirements for this role, we have decided not to advance your candidacy to the interview stage at this time.

Key areas of consideration:
{feedback_points}

We maintain high hiring bars for our immediate engineering needs, but we will keep your profile in our talent pool for future openings that more closely align with your skill set.

We wish you every success in your ongoing job search and career endeavors.

Best regards,
Talent Acquisition Team
{COMPANY_NAME}
"""
    return {
        "to": candidate_email,
        "subject": f"Update regarding your application for {position_applied} at {COMPANY_NAME}",
        "body": body
    }
