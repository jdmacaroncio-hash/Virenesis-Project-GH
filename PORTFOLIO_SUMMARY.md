# Virenesis BigQuery Validation Pipeline - Portfolio Summary

## 📋 Project Overview

**Virenesis** is an enterprise-grade BigQuery validation pipeline that automates SQL execution across Google Cloud Platform (GCP). The project demonstrates proficiency in modern DevOps practices, CI/CD automation, and cloud data engineering with multiple deployment options.

### Project Goals
- ✅ Centralized SQL file management in version control
- ✅ Automated validation workflow via GitHub Actions
- ✅ Local execution capability for development
- ✅ Apache Airflow integration for Cloud Composer orchestration
- ✅ Secure credential management with GitHub Secrets
- ✅ Scalable multi-SQL file processing

---

## 🏗️ Architecture & Workflow

```
┌─────────────────────────────────────────────────────────────┐
│           GIT REPOSITORY (Source Control)                   │
│  ├─ SQL Files (dags/sql/*.sql)                              │
│  ├─ Python Connector (scripts/bigquery_connector.py)        │
│  ├─ GitHub Actions Workflow (.github/workflows/)            │
│  └─ Airflow DAG (dags/bigquery_pipeline_dag.py)            │
└────────────┬────────────────────────────────────────────────┘
             │
      ┌──────┴──────┬──────────────┐
      │             │              │
      ▼             ▼              ▼
  LOCAL ENV    GITHUB ACTIONS  CLOUD COMPOSER
  (Python)     (Ubuntu Runner) (Apache Airflow)
      │             │              │
      └──────┬──────┴──────────────┘
             │
             ▼
      ┌─────────────────┐
      │  GCP BigQuery   │
      │  Execute SQLs   │
      │  Return Results │
      └─────────────────┘
```

---

## 🔧 Technical Stack

### Languages & Frameworks
- **Python 3.11** - Primary development language
- **Bash/PowerShell** - CI/CD scripting
- **SQL** - BigQuery query language
- **YAML** - GitHub Actions & Airflow DAG configuration

### Cloud Technologies
- **Google Cloud Platform (GCP)**
  - BigQuery (data warehouse & execution engine)
  - Service Accounts (secure authentication)
  - IAM (role-based access control)
- **GitHub Actions** - CI/CD automation platform
- **Apache Airflow** (Cloud Composer optional) - workflow orchestration

### Key Dependencies
```
google-cloud-bigquery>=3.25.0
google-auth (included in BigQuery client)
```

### Development Tools
- **Git** - Version control
- **GitHub** - Repository hosting & secrets management
- **VS Code** - Code editor
- **Python Virtual Environment** - Dependency isolation

---

## 📦 Project Structure

```
Virenesis-Project-GH/
├── .github/
│   └── workflows/
│       └── bigquery-validate.yml        # GitHub Actions CI/CD workflow
├── dags/
│   ├── sql/
│   │   ├── 01_example_bigquery_view.sql
│   │   └── 02_sample_ecommerce_data.sql (scalable)
│   └── bigquery_pipeline_dag.py         # Apache Airflow DAG
├── scripts/
│   └── bigquery_connector.py            # Core execution engine
├── requirements.txt                      # Python dependencies
├── README.md                             # User documentation
└── .gitignore                            # Git ignore rules
```

---

## ⚙️ Setup & Execution Process

### Phase 1: Local Development Setup

#### Step 1.1: Python Virtual Environment
```powershell
# Navigate to project directory
cd "d:\Dev IDE\Dev\Test Project\Virenesis-Project-GH"

# Create virtual environment
python -m venv .venv

# Activate (Windows)
.\.venv\Scripts\Activate.ps1

# Activate (macOS/Linux)
source .venv/bin/activate
```

#### Step 1.2: Install Dependencies
```powershell
pip install --upgrade pip
pip install -r requirements.txt
# Installs: google-cloud-bigquery>=3.25.0
```

#### Step 1.3: GCP Service Account Setup
```powershell
# Set your GCP project ID
$PROJECT_ID = "your-gcp-project-id"

# Create service account
gcloud iam service-accounts create virenesis-connector --project=$PROJECT_ID

# Grant BigQuery Admin role
gcloud projects add-iam-policy-binding $PROJECT_ID `
  --member="serviceAccount:virenesis-connector@$PROJECT_ID.iam.gserviceaccount.com" `
  --role="roles/bigquery.admin"

# Generate and download JSON key
gcloud iam service-accounts keys create "service-account.json" `
  --iam-account="virenesis-connector@$PROJECT_ID.iam.gserviceaccount.com" `
  --project=$PROJECT_ID
```

#### Step 1.4: Configure Environment Variables (.env file)
```bash
# Create .env file in project root
GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
GCP_PROJECT_ID=your-gcp-project-id
GCP_LOCATION=us-central1
```

**IMPORTANT:** Add to `.gitignore`:
```
.env
service-account.json
*.json
```

#### Step 1.5: Test Local Execution
```powershell
# Set environment variable
$env:GOOGLE_APPLICATION_CREDENTIALS = "./service-account.json"

# Run connector
python scripts/bigquery_connector.py `
  --project-id "your-gcp-project-id" `
  --sql-dir dags/sql `
  --location us-central1
```

---

### Phase 2: GitHub Actions CI/CD Setup

#### Step 2.1: Add GitHub Repository Secrets
Navigate to: **GitHub Repository → Settings → Secrets and variables**

**Create Repository Secret:**
- Name: `GCP_SERVICE_ACCOUNT_JSON`
- Value: *(entire contents of service-account.json file)*

```json
{
  "type": "service_account",
  "project_id": "your-project-id",
  "private_key_id": "...",
  "private_key": "...",
  "client_email": "...",
  "client_id": "...",
  "auth_uri": "...",
  "token_uri": "...",
  "auth_provider_x509_cert_url": "...",
  "client_x509_cert_url": "..."
}
```

#### Step 2.2: Add GitHub Repository Variables
Navigate to: **GitHub Repository → Settings → Secrets and variables → Variables**

**Variable 1:**
- Name: `GCP_PROJECT_ID`
- Value: `your-gcp-project-id`

**Variable 2:**
- Name: `GCP_LOCATION`
- Value: `us-central1`

#### Step 2.3: Trigger Workflow
- Navigate to **GitHub → Actions → BigQuery Validate**
- Click **Run workflow** button
- Select branch: **main**
- Click **Run workflow**

#### Step 2.4: Monitor Execution
- View real-time logs in the workflow run page
- Check each step:
  - ✅ Checkout repository
  - ✅ Setup Python 3.11
  - ✅ Install dependencies
  - ✅ Validate Python syntax
  - ✅ Execute BigQuery connector
  - ✅ View job results

---

### Phase 3: Apache Airflow (Cloud Composer) Integration

#### Step 3.1: Cloud Composer Environment Setup
```bash
# Create Composer environment (if not exists)
gcloud composer environments create virenesis-composer \
  --location us-central1 \
  --python-version 3 \
  --project your-gcp-project-id
```

#### Step 3.2: Deploy DAG to Cloud Composer
```bash
# The Airflow DAG is already configured in dags/bigquery_pipeline_dag.py
# Upload to Cloud Composer's DAG folder

gcloud composer environments storage dags import \
  --environment=virenesis-composer \
  --location=us-central1 \
  --source=dags/bigquery_pipeline_dag.py
```

#### Step 3.3: Trigger DAG from Airflow UI
- Open Cloud Composer Airflow UI
- Search for DAG: **bigquery_sql_pipeline**
- Click **Trigger DAG** button
- Monitor execution in real-time

---

## 🔐 Security & Credentials Management

### Best Practices Implemented

| Practice | Implementation |
|----------|-----------------|
| **Secret Storage** | GitHub Secrets (not in code) |
| **Credential File** | Service Account JSON (secure download) |
| **Environment Variables** | `GOOGLE_APPLICATION_CREDENTIALS` |
| **IAM Roles** | Least privilege (BigQuery Admin) |
| **Git Ignore** | Credentials excluded from VCS |
| **BOM Handling** | UTF-8 BOM stripping in connector |

### Credential Lifecycle
```
1. Create Service Account in GCP IAM Console
   ↓
2. Download JSON key (keep secure)
   ↓
3. Add to GitHub Secrets (encrypted storage)
   ↓
4. Workflow retrieves from secrets at runtime
   ↓
5. Connector uses for BigQuery authentication
   ↓
6. Temporary cleanup after workflow completion
```

---

## 🚀 Core Components

### 1. BigQuery Connector (scripts/bigquery_connector.py)

**Features:**
- SQL file discovery (recursive scanning)
- Single file or directory execution
- UTF-8 BOM handling
- Service account authentication
- Sorted execution order (alphabetical)
- Result reporting

**Command-line Arguments:**
```
--project-id (required)     : GCP project ID
--sql-dir (optional)        : Directory of SQL files
--sql-file (optional)       : Single SQL file
--location (optional)       : BigQuery location (default: US)
```

**Execution Flow:**
```
Parse Arguments
    ↓
Discover SQL Files
    ↓
Load Credentials (Service Account or Default)
    ↓
Connect to BigQuery
    ↓
Execute Each SQL File (sorted)
    ↓
Return Results & Row Count
    ↓
Log Output
```

### 2. GitHub Actions Workflow (.github/workflows/bigquery-validate.yml)

**Workflow Steps:**
1. **Checkout** - Pull repository code
2. **Setup Python 3.11** - Configure runtime
3. **Install Dependencies** - pip install requirements.txt
4. **Write Credentials** - Create temp JSON file from secret
5. **Validate Syntax** - Check Python code
6. **Run Connector** - Execute BigQuery SQL files

**Trigger Method:** Manual (`workflow_dispatch`)

### 3. Apache Airflow DAG (dags/bigquery_pipeline_dag.py)

**DAG Configuration:**
- **DAG ID:** `bigquery_sql_pipeline`
- **Start Date:** 2024-01-01
- **Schedule:** None (manual trigger)
- **Tags:** bigquery, sql, manual

**Task:** BashOperator executing connector script

---

## 📊 Key Capabilities

### SQL File Discovery
- Recursive scanning of `dags/sql/` directory
- Sorted alphabetical execution (01, 02, 03...)
- UTF-8 encoding with BOM detection
- Error handling for missing files

### Multiple Execution Methods

| Method | Trigger | Use Case |
|--------|---------|----------|
| **Local CLI** | Manual command | Development & testing |
| **GitHub Actions** | Manual workflow dispatch | CI/CD validation |
| **Cloud Composer** | Airflow UI / Schedule | Production orchestration |
| **Cloud Composer API** | gcloud commands | Programmatic trigger |

### Credential Management
- Service account authentication
- Default credential fallback (gcloud auth)
- Environment variable configuration
- Secure GitHub secrets integration

---

## 📈 Scalability & Extension

### Adding New SQL Files
1. Create `.sql` file in `dags/sql/`
2. Follow naming convention (e.g., `03_your_query.sql`)
3. Commit to repository
4. Trigger workflow automatically picks up new files

### Extending the Connector
```python
# Example: Add custom preprocessing
def preprocess_query(query_text: str) -> str:
    # Add parameterization, dynamic values, etc.
    return modified_query

# Example: Add result export
def export_results(job_id: str, results: Any) -> None:
    # Export to BigQuery table, GCS, or elsewhere
    pass
```

### Adding CI/CD Checks
- Add linting step (sqlfluff, pylint)
- Add validation queries
- Add cost estimation
- Add deployment approval gates

---

## ✅ Testing & Validation

### Pre-deployment Checks
1. **Python Syntax Validation** - `python -m py_compile`
2. **SQL File Existence** - Directory traversal validation
3. **Credential Availability** - Secret presence verification
4. **BigQuery Connectivity** - Service account permission test

### Example Test Query
```sql
-- 01_example_bigquery_view.sql
SELECT 1 AS status_value;
-- Returns: 1 row
```

---

## 📚 Documentation & References

### Tool Documentation
- [Google Cloud BigQuery](https://cloud.google.com/bigquery/docs)
- [Google Cloud Service Accounts](https://cloud.google.com/iam/docs/service-accounts)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Apache Airflow DAG Authoring](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html)
- [Cloud Composer (Managed Airflow)](https://cloud.google.com/composer/docs)

### Related Skills Demonstrated
- Cloud authentication and authorization (IAM)
- CI/CD pipeline design and implementation
- Infrastructure automation
- Data pipeline orchestration
- Version control and GitOps practices
- Python scripting and development
- Bash/PowerShell scripting
- DevOps best practices

---

## 🎯 Summary of Tools Used

### Development & Version Control
| Tool | Purpose | Usage |
|------|---------|-------|
| **Git** | Version control | Repository management |
| **GitHub** | Repository hosting | Code storage & collaboration |
| **VS Code** | Code editor | Development environment |

### Infrastructure & Cloud
| Tool | Purpose | Usage |
|------|---------|-------|
| **Google Cloud Platform (GCP)** | Cloud infrastructure | Compute, storage, analytics |
| **BigQuery** | Data warehouse | SQL execution engine |
| **Cloud Composer** | Managed Airflow | Workflow orchestration |
| **IAM Service Accounts** | Authentication | Secure API access |

### Automation & CI/CD
| Tool | Purpose | Usage |
|------|---------|-------|
| **GitHub Actions** | CI/CD automation | Automated workflow execution |
| **Apache Airflow** | Workflow orchestration | DAG scheduling and monitoring |
| **Python** | Scripting language | Connector implementation |
| **gcloud CLI** | GCP command-line | Resource provisioning & auth |

### Languages & Frameworks
| Technology | Usage |
|------------|-------|
| **Python 3.11** | Connector script & DAG |
| **SQL** | BigQuery queries |
| **YAML** | Workflow & DAG config |
| **Bash/PowerShell** | CI/CD scripting |

---

## 🏆 Achievements & Learning Outcomes

### Skills Demonstrated
✅ **Cloud Engineering** - GCP, BigQuery, IAM  
✅ **DevOps** - CI/CD pipelines, infrastructure automation  
✅ **Data Engineering** - SQL execution, orchestration  
✅ **Python Development** - Connector scripting, error handling  
✅ **Security** - Credential management, least privilege access  
✅ **Workflow Automation** - GitHub Actions, Apache Airflow  
✅ **Documentation** - Code comments, README, configuration  

### Business Value
- Automated SQL validation reduces manual errors
- Multi-execution methods support dev → staging → prod workflows
- Secure credential management ensures compliance
- Scalable design supports growing SQL queries
- Version control provides audit trail and rollback capability

---

## 📞 Quick Reference Commands

### Local Execution
```powershell
# Activate environment
.\.venv\Scripts\Activate.ps1

# Set credentials
$env:GOOGLE_APPLICATION_CREDENTIALS = "./service-account.json"

# Run connector
python scripts/bigquery_connector.py --project-id your-project-id --sql-dir dags/sql --location us-central1
```

### GitHub Actions
```bash
# Trigger workflow (via CLI)
gh workflow run bigquery-validate.yml

# Monitor workflow
gh run view --exit-status
```

### Cloud Composer
```bash
# Deploy DAG
gcloud composer environments storage dags import --environment=virenesis-composer --location=us-central1 --source=dags/bigquery_pipeline_dag.py

# Trigger DAG
gcloud composer environments run virenesis-composer --location=us-central1 dags trigger -- bigquery_sql_pipeline
```

---

## 🔗 Portfolio Highlights

This project exemplifies:
1. **Modern DevOps** - CI/CD automation with GitHub Actions
2. **Cloud Proficiency** - GCP, BigQuery, service accounts
3. **Data Engineering** - SQL orchestration at scale
4. **Security Best Practices** - Secret management, IAM roles
5. **Python Development** - Clean, documented code
6. **Workflow Orchestration** - Apache Airflow integration
7. **Infrastructure as Code** - YAML configuration
8. **Problem Solving** - Multi-execution path architecture

---

**Created:** 2026-08-17  
**Status:** Production-Ready  
**Maintenance:** Actively maintained  
