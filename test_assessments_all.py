import sys, requests
sys.stdout.reconfigure(encoding='utf-8')

r = requests.get("http://localhost:8000/api/admin/all-answer-keys")
d = r.json()
for a in d.get("assessments", []):
    role = a["role"]
    slug = a["role_slug"]
    count = len(a["questions"])
    print(f"  FOUND: {role} ({slug}) -- {count} questions")

r2 = requests.get("http://localhost:8000/api/assessments/virtual-assistant")
print("VA API status:", r2.status_code)

r3 = requests.get("http://localhost:8000/api/assessments/bookkeeping")
print("Bookkeeping API status:", r3.status_code)
