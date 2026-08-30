import requests

def run_tests():
    # 1. Test invalid access
    r1 = requests.post("http://localhost:8000/api/assessments/verify-access", json={
        "identifier": "VIR-APP-9999",
        "email": "invalid@example.com"
    })
    print("Test 1 (Invalid Access):", r1.json())

    # 2. Get real candidates
    cands = requests.get("http://localhost:8000/api/candidates").json().get("candidates", [])
    
    # Test eligible candidate
    for c in cands:
        if c["status"] == "FOR_ASSESSMENT":
            r2 = requests.post("http://localhost:8000/api/assessments/verify-access", json={
                "identifier": f"VIR-APP-{c['id']}",
                "email": c["candidate_email"]
            })
            print(f"Test 2 (Eligible Candidate #{c['id']} {c['candidate_name']}):", r2.json())
            break

    # Test candidate who already took the test
    for c in cands:
        if c["status"] in ["ASSESSMENT_PASSED", "BG_CHECK_COMPLETED", "HIRED", "ONBOARDED"]:
            r3 = requests.post("http://localhost:8000/api/assessments/verify-access", json={
                "identifier": f"VIR-APP-{c['id']}",
                "email": c["candidate_email"]
            })
            print(f"Test 3 (Completed Candidate #{c['id']} {c['candidate_name']}):", r3.json())
            break

if __name__ == "__main__":
    run_tests()
