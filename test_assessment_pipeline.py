import json
from app.main import app
from fastapi.testclient import TestClient

client = TestClient(app)

def test_assessment_endpoints():
    print("Testing /api/assessments...")
    res = client.get("/api/assessments")
    assert res.status_code == 200, f"Expected 200, got {res.status_code}"
    assessments = res.json()["assessments"]
    assert len(assessments) == 3, f"Expected 3 assessments, got {len(assessments)}"
    print(f"Found {len(assessments)} assessments:")
    for a in assessments:
        print(f" - {a['role']} ({a['role_slug']}): {a['form_link']} with {a['total_questions']} questions")

    # Test individual exam retrieval
    for slug in ["data-engineer", "ai-specialist", "data-analyst"]:
        print(f"\nTesting /api/assessments/{slug}...")
        res = client.get(f"/api/assessments/{slug}")
        assert res.status_code == 200
        data = res.json()
        assert data["total_questions"] == 30
        assert len(data["questions"]) == 30
        print(f"Role {data['role']} loaded 30 questions successfully.")
        
        # Verify Section A (1-20) and Section B (21-30)
        sec_a = [q for q in data["questions"] if q["id"] <= 20]
        sec_b = [q for q in data["questions"] if q["id"] > 20]
        assert len(sec_a) == 20
        assert len(sec_b) == 10
        print(f" - Section A (Multiple Choice): {len(sec_a)} items")
        print(f" - Section B (Situational Scenarios): {len(sec_b)} items")

    # Test submitting an exam for grading
    print("\nTesting /api/assessments/submit for Data Engineer...")
    sample_answers = {str(i): "A" for i in range(1, 31)}
    submit_res = client.post("/api/assessments/submit", json={
        "candidate_name": "Test Candidate",
        "candidate_email": "candidate@test.com",
        "role_slug": "data-engineer",
        "answers": sample_answers
    })
    assert submit_res.status_code == 200
    grade_data = submit_res.json()["result"]
    print(f"Grading output: {grade_data['correct_count']}/30 ({grade_data['score_percentage']}%) - Status: {grade_data['status']}")
    assert "breakdown" in grade_data
    assert len(grade_data["breakdown"]) == 30

    # Test Web routes
    print("\nTesting Web Routes...")
    for route in ["/assessment", "/assessment/data-engineer", "/assessment/ai-specialist", "/assessment/data-analyst"]:
        web_res = client.get(route)
        assert web_res.status_code == 200
        print(f"Web Route {route} returned HTTP 200 OK.")

    print("\nALL ASSESSMENT TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    test_assessment_endpoints()
