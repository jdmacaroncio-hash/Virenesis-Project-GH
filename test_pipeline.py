import io
import json
from fastapi.testclient import TestClient
from app.main import app
from app.database import init_db, get_all_candidates

init_db()
client = TestClient(app)

def test_pipeline_and_interview_status():
    print("Testing Candidate Application + Interview Status Transition...")
    
    # 1. Apply as Data Engineer
    with open("sample_resumes/data_engineer_qualified.txt", "rb") as f:
        file_bytes = f.read()

    response = client.post(
        "/api/apply",
        data={
            "name": "Alex Rivera",
            "email": "alex.rivera@example.com",
            "contact_number": "+1 (555) 234-5678",
            "birthday": "1994-06-15",
            "years_of_experience": "4.5",
            "position_applied": "Data Engineer"
        },
        files={"resume_file": ("alex_rivera_resume.txt", io.BytesIO(file_bytes), "text/plain")}
    )
    assert response.status_code == 200
    candidate_id = response.json()["candidate_id"]
    print(f"[PASS] Candidate applied with ID: {candidate_id}")

    # 2. Update Interview Status to PASSED
    patch_res = client.patch(
        f"/api/candidates/{candidate_id}/interview-status",
        json={"interview_status": "PASSED", "notes": "Candidate performed excellently in system design."}
    )
    assert patch_res.status_code == 200
    patch_data = patch_res.json()
    assert patch_data["new_status"] == "FOR_ASSESSMENT"
    assert patch_data["interview_status"] == "PASSED"
    print(f"[PASS] Candidate status successfully advanced to: {patch_data['new_status']}")

    # 3. Verify SQLite column migration and data persistence
    candidates = client.get("/api/candidates").json()["candidates"]
    candidate = next(c for c in candidates if c["id"] == candidate_id)
    assert candidate["status"] == "FOR_ASSESSMENT"
    assert candidate["interview_status"] == "PASSED"
    assert candidate["interview_notes"] == "Candidate performed excellently in system design."
    print("[PASS] SQLite persistence & column migration verified!\n")

if __name__ == "__main__":
    test_pipeline_and_interview_status()
    print("[SUCCESS] ALL TESTS PASSED!")
