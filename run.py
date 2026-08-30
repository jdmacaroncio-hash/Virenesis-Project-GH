import uvicorn

if __name__ == "__main__":
    print("=" * 70)
    print(" [*] Starting Virenesis TalentFlow AI Recruitment System")
    print(" [*] Access UI & Candidate Application: http://localhost:8000")
    print(" [*] Interactive API Docs: http://localhost:8000/docs")
    print("=" * 70)
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)

