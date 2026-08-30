import os
from typing import Dict, List, Any

# Job Descriptions and Mandatory Requirements
JOB_REQUIREMENTS: Dict[str, Dict[str, Any]] = {
    "Data Engineer": {
        "title": "Data Engineer",
        "department": "Data Platform & Engineering",
        "min_years_experience": 3,
        "mandatory_requirements": [
            "Proficiency in Python or Scala",
            "Strong SQL and data modeling expertise",
            "Hands-on experience with modern data pipelines (e.g., Airflow, Spark, dbt, or Kafka)",
            "Cloud data warehouse experience (e.g., BigQuery, Snowflake, or Redshift)"
        ],
        "hard_skills": [
            "Python", "SQL", "Spark", "Airflow", "Kafka", "dbt", "PostgreSQL", 
            "BigQuery", "Snowflake", "AWS/GCP/Azure", "Docker", "Data Warehousing", "ETL/ELT"
        ],
        "preferred_education": ["Computer Science", "Software Engineering", "Information Technology", "Data Science", "Mathematics"],
        "culture_alignment_keywords": ["scalability", "pipeline optimization", "data quality", "cross-functional collaboration", "agile", "documentation"]
    },
    "AI Specialist": {
        "title": "AI Specialist",
        "department": "Artificial Intelligence & Machine Learning",
        "min_years_experience": 3,
        "mandatory_requirements": [
            "Strong programming skills in Python",
            "Demonstrated experience building and fine-tuning LLMs, NLP, or Computer Vision models",
            "Expertise with ML frameworks (PyTorch, TensorFlow, or Hugging Face Transformers)",
            "Experience with Vector Databases, RAG pipelines, or Agentic AI architectures"
        ],
        "hard_skills": [
            "Python", "PyTorch", "TensorFlow", "Hugging Face", "Transformers", "RAG", 
            "LangChain", "LlamaIndex", "Vector DBs (Chroma, Pinecone, Qdrant)", "FastAPI", "Docker", "MLOps", "LLMs"
        ],
        "preferred_education": ["Computer Science", "Artificial Intelligence", "Machine Learning", "Mathematics", "Statistics", "Robotics"],
        "culture_alignment_keywords": ["innovation", "autonomous problem solving", "research-to-production", "experimentation", "ethical AI", "mentorship"]
    },
    "Data Analyst": {
        "title": "Data Analyst",
        "department": "Business Intelligence & Analytics",
        "min_years_experience": 2,
        "mandatory_requirements": [
            "Advanced SQL querying and aggregation skills",
            "Proficiency with BI & Visualization tools (e.g., Tableau, Power BI, Looker, or Metabase)",
            "Python or R for exploratory data analysis and statistical modeling",
            "Demonstrated experience presenting actionable business insights to stakeholders"
        ],
        "hard_skills": [
            "SQL", "Python", "R", "Tableau", "Power BI", "Looker", "Excel", "Statistics", 
            "Data Visualization", "Cohort Analysis", "A/B Testing", "KPI Dashboards", "Data Storytelling"
        ],
        "preferred_education": ["Statistics", "Economics", "Business Analytics", "Computer Science", "Mathematics", "Finance"],
        "culture_alignment_keywords": ["stakeholder communication", "business acumen", "data curiosity", "attention to detail", "storytelling", "proactivity"]
    },
    "Virtual Assistant": {
        "title": "Virtual Assistant",
        "department": "Operations & Executive Support",
        "min_years_experience": 1,
        "mandatory_requirements": [
            "Proficiency in executive calendar and email management (Google Workspace, MS Office)",
            "Demonstrated administrative assistance, customer support, or data entry experience",
            "Strong written and verbal English communication skills",
            "Experience with project management tools (e.g., Notion, Trello, Asana, or ClickUp)"
        ],
        "hard_skills": [
            "Google Workspace", "Gmail", "Google Calendar", "Microsoft Office", "Excel", "Asana", 
            "Trello", "ClickUp", "Notion", "Slack", "Zoom", "Customer Support", "Data Entry", "Email Management", "Scheduling", "CRM"
        ],
        "preferred_education": ["Business Administration", "Communications", "Information Technology", "Office Administration", "Liberal Arts"],
        "culture_alignment_keywords": ["proactivity", "time management", "organization", "confidentiality", "attention to detail", "resourcefulness"]
    },
    "Bookkeeping": {
        "title": "Bookkeeping",
        "department": "Finance & Accounting",
        "min_years_experience": 2,
        "mandatory_requirements": [
            "Hands-on experience with accounting software (QuickBooks, Xero, Wave, or NetSuite)",
            "Proficiency in bank reconciliation, accounts payable (AP), and accounts receivable (AR)",
            "Solid understanding of General Ledger and financial statement preparation (P&L, Balance Sheet)",
            "Advanced Excel spreadsheet proficiency (Pivot Tables, VLOOKUP/XLOOKUP, formulas)"
        ],
        "hard_skills": [
            "QuickBooks", "Xero", "NetSuite", "Excel", "Bank Reconciliation", "Accounts Payable", 
            "Accounts Receivable", "General Ledger", "Payroll", "Invoicing", "Tax Preparation", "Financial Reporting", "P&L", "Bookkeeping"
        ],
        "preferred_education": ["Accountancy", "Finance", "Business Administration", "Commerce", "Economics"],
        "culture_alignment_keywords": ["accuracy", "integrity", "financial compliance", "audit-readiness", "analytical precision", "timeliness"]
    }
}

DEFAULT_INTERVIEWER_EMAIL = "recruitment@virenesis.com"
COMPANY_NAME = "Virenesis Technologies"
DEFAULT_MEET_DURATION_MINUTES = 45

# Google Sheets Configuration (Configured via environment variables or UI settings)
GOOGLE_SHEET_WEBHOOK_URL = os.environ.get("GOOGLE_SHEET_WEBHOOK_URL", "")
GOOGLE_SHEET_ID = os.environ.get("GOOGLE_SHEET_ID", "")

# n8n Automation Lifecycle Webhooks (Configured via environment variables or UI settings)
N8N_WEBHOOK_URL = os.environ.get("N8N_WEBHOOK_URL", "")
N8N_INTERVIEW_WEBHOOK_URL = os.environ.get("N8N_INTERVIEW_WEBHOOK_URL", "")
N8N_ASSESSMENT_WEBHOOK_URL = os.environ.get("N8N_ASSESSMENT_WEBHOOK_URL", "")
N8N_BACKGROUND_CHECK_WEBHOOK_URL = os.environ.get("N8N_BACKGROUND_CHECK_WEBHOOK_URL", "")
