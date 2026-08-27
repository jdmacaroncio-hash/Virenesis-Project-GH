# Tools & Technologies Reference

## 🛠️ Technology Stack Used

### Cloud Platforms
- ✅ **Google Cloud Platform (GCP)** - Cloud infrastructure provider
  - BigQuery - Data warehouse & SQL execution engine
  - Cloud Composer - Managed Apache Airflow service
  - IAM (Identity & Access Management) - Authentication & authorization
  - Service Accounts - Machine-to-machine authentication

### CI/CD & Automation
- ✅ **GitHub Actions** - CI/CD automation platform
- ✅ **Apache Airflow** - Workflow orchestration & scheduling
  - DAG (Directed Acyclic Graph) authoring
  - Task dependencies & error handling
  - Web UI monitoring

### Programming Languages
- ✅ **Python 3.11** - Primary scripting language
  - google-cloud-bigquery library (v3.25.0+)
  - google-oauth2 for service account auth
  - Standard library (argparse, pathlib, json, os)
  
- ✅ **SQL** - BigQuery SQL dialect
  - DDL (Data Definition Language)
  - DML (Data Manipulation Language)
  - Query execution & validation

- ✅ **YAML** - Configuration language
  - GitHub Actions workflow syntax
  - Airflow DAG configuration
  - Environment variable definition

- ✅ **Bash/PowerShell** - Shell scripting
  - Environment setup & configuration
  - File operations
  - Credential handling

### Development Tools
- ✅ **Git** - Version control system
  - Repository management
  - Commit history & branching
  - Integration with GitHub

- ✅ **GitHub** - Repository hosting platform
  - Secrets & Variables management
  - Actions workflows
  - Collaboration & code review

- ✅ **VS Code** - Code editor
  - Syntax highlighting
  - Debugging & terminal integration
  - Extensions & plugins

- ✅ **gcloud CLI** - Google Cloud command-line tool
  - Service account creation & management
  - Project configuration
  - Authentication setup

- ✅ **Python Virtual Environment** - Dependency isolation
  - Package management
  - Environment-specific configurations
  - Reproducible builds

### Libraries & Frameworks
```
google-cloud-bigquery>=3.25.0    # BigQuery client
google-auth                       # Google Cloud authentication
google-oauth2                     # OAuth2 service account auth
apache-airflow                    # Workflow orchestration
pathlib                           # File path operations (stdlib)
argparse                          # CLI argument parsing (stdlib)
json                              # JSON handling (stdlib)
```

---

## 📊 Process Flow & Tools Used

### Phase 1: Local Development
```
Tool: Python 3.11 + venv
Purpose: Create isolated development environment
Action: Create virtual environment, install dependencies

Tool: Git + GitHub
Purpose: Version control & code repository
Action: Clone repository, manage code changes

Tool: gcloud CLI
Purpose: GCP resource provisioning
Action: Create service account, manage IAM roles

Tool: Environment Variables (.env)
Purpose: Store local configuration
Action: Configure GCP_PROJECT_ID, CREDENTIALS path
```

### Phase 2: GitHub Actions CI/CD
```
Tool: GitHub Secrets & Variables
Purpose: Secure credential storage
Action: Store GCP_SERVICE_ACCOUNT_JSON, project variables

Tool: GitHub Actions Workflows (YAML)
Purpose: Automated pipeline execution
Action: Trigger on demand, run Python scripts

Tool: Ubuntu Runner (in Actions)
Purpose: Execution environment
Action: Execute tests, run BigQuery connector

Tool: Python 3.11 (via actions/setup-python)
Purpose: Runtime environment
Action: Execute bigquery_connector.py script
```

### Phase 3: Cloud Composer (Apache Airflow)
```
Tool: Cloud Composer Environment
Purpose: Managed Airflow service
Action: Host & orchestrate DAGs

Tool: Apache Airflow DAG
Purpose: Define workflow tasks
Action: BashOperator to execute connector script

Tool: Airflow UI
Purpose: Monitoring & triggering
Action: View DAG runs, trigger manually, view logs

Tool: BigQuery (as data layer)
Purpose: SQL execution & storage
Action: Execute queries, store results
```

---

## 🔐 Security Tools & Practices

| Tool/Practice | Implementation |
|---------------|-----------------|
| **GitHub Secrets** | Store `GCP_SERVICE_ACCOUNT_JSON` encrypted |
| **GitHub Variables** | Store `GCP_PROJECT_ID`, `GCP_LOCATION` |
| **Service Accounts** | Machine-to-machine auth (not user credentials) |
| **IAM Roles** | `roles/bigquery.admin` (least privilege) |
| **.gitignore** | Exclude credentials from version control |
| **GOOGLE_APPLICATION_CREDENTIALS** | Env variable for credential path |
| **Temporary Files** | Clean up after workflow execution |

---

## 📋 Complete Tools Checklist

### Essential Tools (Required)
- [ ] Python 3.11
- [ ] Git
- [ ] GitHub account & repository
- [ ] Google Cloud Platform (GCP) account
- [ ] gcloud CLI
- [ ] Virtual environment (venv)
- [ ] VS Code (recommended editor)

### Development Tools (Recommended)
- [ ] Pylint (Python linting)
- [ ] Black (Python formatting)
- [ ] sqlfluff (SQL linting)
- [ ] Postman (API testing)

### GCP Services (Required)
- [ ] BigQuery (data warehouse)
- [ ] IAM (service accounts & roles)
- [ ] Cloud Composer (optional, for Airflow)
- [ ] Cloud Logging (monitoring)

### CI/CD Tools
- [ ] GitHub Actions (included with GitHub)
- [ ] Apache Airflow (via Cloud Composer)
- [ ] GitHub CLI (optional)

### Libraries & Packages
- [ ] google-cloud-bigquery (v3.25.0+)
- [ ] google-auth
- [ ] google-oauth2

---

## 🚀 Tool Installation Guide

### Python 3.11
```bash
# Windows (via Windows Store or python.org)
winget install Python.Python.3.11
# or
Download from: https://www.python.org/downloads/

# macOS
brew install python@3.11

# Linux (Ubuntu/Debian)
sudo apt update && sudo apt install python3.11
```

### Git
```bash
# Windows
winget install Git.Git

# macOS
brew install git

# Linux
sudo apt install git
```

### gcloud CLI
```bash
# Download from: https://cloud.google.com/sdk/docs/install
# or

# Windows (via Windows Installer)
winget install Google.CloudSDK

# macOS
brew install --cask google-cloud-sdk

# Linux
curl https://sdk.cloud.google.com | bash
```

### Python Dependencies
```bash
# After activating virtual environment
pip install -r requirements.txt
# Installs: google-cloud-bigquery>=3.25.0
```

---

## 🔧 Tool Configuration

### Git Configuration
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
git config --global credential.helper manager-core
```

### gcloud Configuration
```bash
gcloud auth login
gcloud config set project your-gcp-project-id
gcloud auth application-default login
```

### GitHub CLI (Optional)
```bash
# Authenticate
gh auth login

# Trigger workflow
gh workflow run bigquery-validate.yml

# Monitor run
gh run list
```

---

## 📈 Performance & Monitoring Tools

| Tool | Purpose | Integration |
|------|---------|-------------|
| **Cloud Logging** | Centralized logs | GCP console |
| **BigQuery Audit Logs** | Query history | Cloud Logging |
| **GitHub Actions Logs** | Workflow execution | GitHub Actions UI |
| **Airflow Web UI** | DAG monitoring | Cloud Composer UI |
| **BigQuery Job History** | Query performance | BigQuery console |

---

## 🎓 Learning Resources by Tool

### Python & BigQuery
- [Google BigQuery Python Client](https://googleapis.dev/python/bigquery/latest/)
- [Python Official Documentation](https://docs.python.org/3.11/)
- [Google Cloud Python Libraries](https://cloud.google.com/python/docs)

### GitHub & Git
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Git Documentation](https://git-scm.com/doc)
- [GitHub CLI Manual](https://cli.github.com/manual/)

### Google Cloud Platform
- [GCP Documentation](https://cloud.google.com/docs)
- [BigQuery Documentation](https://cloud.google.com/bigquery/docs)
- [Cloud Composer Documentation](https://cloud.google.com/composer/docs)
- [IAM Documentation](https://cloud.google.com/iam/docs)

### Apache Airflow
- [Apache Airflow Official Docs](https://airflow.apache.org/docs/)
- [Cloud Composer Best Practices](https://cloud.google.com/composer/docs/composer-2/best-practices)
- [DAG Best Practices](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

---

## ✅ Tool Verification Checklist

### Pre-Setup
- [ ] Python 3.11 installed (`python --version`)
- [ ] Git installed (`git --version`)
- [ ] GitHub account created
- [ ] GCP account created
- [ ] gcloud CLI installed (`gcloud --version`)

### Post-Setup
- [ ] Virtual environment activated (shows `(.venv)` in prompt)
- [ ] Dependencies installed (`pip list`)
- [ ] gcloud authenticated (`gcloud auth list`)
- [ ] Service account JSON downloaded
- [ ] GitHub secrets configured
- [ ] GitHub Actions workflow visible

### Pre-Execution
- [ ] SQL files in `dags/sql/` directory
- [ ] `GOOGLE_APPLICATION_CREDENTIALS` environment variable set
- [ ] GCP project ID configured
- [ ] BigQuery API enabled in GCP
- [ ] Service account has BigQuery Admin role

---

**Last Updated:** 2026-08-17  
**Status:** Complete  
