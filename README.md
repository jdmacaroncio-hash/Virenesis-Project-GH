# Virenesis TalentFlow AI – Autonomous HR Recruitment & Screening System

An autonomous, senior Human Resources Screening & Recruitment application for **Virenesis Technologies**. It evaluates candidate profiles and resumes (.pdf, .docx, .txt), makes objective qualification decisions using a 4-pillar weighted rubric, coordinates Google Meet interview scheduling, drafts personalized email responses, and maintains persistent pipeline records in SQLite.

---

## 🏗 System Architecture & Workflow

```mermaid
graph TD
    A[Candidate Application Form] -->|Multipart Form + Resume PDF/DOCX| B(FastAPI /api/apply)
    B --> C[Resume Text Extractor: pypdf / python-docx]
    C --> D[TalentFlow AI Screening Agent]
    D --> E{4-Pillar Weighted Score >= 75 & Mandatory Reqs?}
    E -->|QUALIFIED| F[Generate Google Meet & Calendar Payload]
    F --> G[Draft Interview Invitation Email]
    F --> H[Status: INTERVIEW_SCHEDULED]
    E -->|DISQUALIFIED| I[Document Specific Gaps & Reasons]
    I --> J[Draft Empathetic Rejection Email]
    I --> K[Status: SCREENING_REJECTED]
    H --> L[(SQLite Database: recruitment.db)]
    K --> L
    L --> M[HR Recruiter Pipeline & Scorecard Dashboard]
```

---

## 📊 4-Pillar Evaluation Rubric (0 – 100 Score)

1. **Hard Skills & Technical Alignment (35% weight)**: Matches technical toolchain (e.g. PyTorch, Spark, BigQuery, SQL, RAG, Airflow) and mandatory requirements.
2. **Relevant Work Experience & Impact (35% weight)**: Assesses years of experience against minimum seniority bar and checks for quantifiable metrics & business impact.
3. **Education & Certifications (15% weight)**: Verifies relevant degree and verified certifications (e.g. Google Cloud, Databricks, AWS).
4. **Application Form & Culture Alignment (15% weight)**: Form completeness and cultural value alignment keywords.

---

## 📁 Directory Setup

```
virenesis_recruitment_agent/
├── app/
│   ├── __init__.py
│   ├── main.py                # FastAPI App, CORS, Static Files, Startup
│   ├── config.py              # Role specs, mandatory requirements & rubrics
│   ├── database.py            # SQLite database schema and persistence CRUD
│   ├── parsers/
│   │   ├── __init__.py
│   │   └── resume_parser.py   # PDF (pypdf), DOCX (python-docx), and text parser
│   ├── agent/
│   │   ├── __init__.py
│   │   ├── screening_agent.py # TalentFlow 4-pillar evaluation engine
│   │   └── calendar_tools.py  # Google Meet link & email generator
│   └── routers/
│       ├── __init__.py
│       └── recruitment.py     # API endpoints (/api/apply, /api/candidates, /api/jobs)
├── static/
│   ├── index.html             # Tailwind SPA (Candidate Form & HR Dashboard)
│   ├── app.js                 # Frontend async handlers, modals & quick test loaders
│   └── styles.css             # Glassmorphism, animations, glowing badges
├── sample_resumes/            # Presets for testing
│   ├── data_engineer_qualified.txt
│   ├── ai_specialist_qualified.txt
│   └── ai_specialist_disqualified.txt
├── requirements.txt
├── run.py                     # Start script
└── README.md
```

---

## 🚀 How to Run the Application

### 1. Install Dependencies
```bash
cd "d:\Dev IDE\Dev\virenesis_recruitment_agent"
pip install -r requirements.txt
```

### 2. Start the Server
```bash
python run.py
```
Or with uvicorn directly:
```bash
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### 3. Open the Application
- **Frontend Portal**: [http://localhost:8000](http://localhost:8000)
- **Interactive OpenAPI Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🧪 Testing with Quick Demo Profiles
On the UI at [http://localhost:8000](http://localhost:8000), use the **"Quick Test Demo Profiles"** buttons at the top of the form:
1. **⚡ Qualified Data Engineer (4.5y)**: Tests high score, auto Google Meet generation, and interview invitation email draft.
2. **⚡ Qualified AI Specialist (5y)**: Tests PhD, RAG/LLM stack matching, and interview invitation email draft.
3. **⚡ Underqualified AI Applicant (0.8y)**: Tests disqualification due to insufficient experience and missing AI stack, triggering documented rejection reasons and feedback email draft.
