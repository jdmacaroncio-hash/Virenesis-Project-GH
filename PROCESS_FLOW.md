# Project Execution Process - Step-by-Step

## 🎯 Complete Workflow Process

### PHASE 1: LOCAL ENVIRONMENT SETUP
**Tools Used:** Python, Git, GitHub, gcloud CLI, Virtual Environment

#### Step 1.1: Clone Repository
```bash
# Navigate to workspace
cd "d:\Dev IDE\Dev\Test Project"

# Clone the GitHub repository
git clone https://github.com/your-username/Virenesis-Project-GH.git
cd Virenesis-Project-GH

# Verify repository structure
ls -la
```
**Status:** ✅ Code downloaded to local machine

---

#### Step 1.2: Create Python Virtual Environment
```powershell
# Create isolated Python environment
python -m venv .venv

# Activate environment (Windows)
.\.venv\Scripts\Activate.ps1

# Verify activation (should show (.venv) in prompt)
python --version  # Should show Python 3.11+
```
**Status:** ✅ Isolated environment created, dependencies won't conflict

---

#### Step 1.3: Install Python Dependencies
```powershell
# Upgrade pip first
python -m pip install --upgrade pip

# Install from requirements.txt
pip install -r requirements.txt

# Verify installation
pip list | grep google-cloud-bigquery
```
**Status:** ✅ Google Cloud BigQuery client installed (v3.25.0+)

---

#### Step 1.4: Configure Google Cloud Project
```bash
# Login to Google Cloud
gcloud auth login
# (This opens browser, you authenticate)

# Set default project
gcloud config set project your-gcp-project-id

# Verify configuration
gcloud config list
```
**Status:** ✅ Authenticated with GCP

---

#### Step 1.5: Create Service Account
```bash
# Set project variable
$PROJECT_ID = "your-gcp-project-id"

# Create service account
gcloud iam service-accounts create virenesis-connector --project=$PROJECT_ID

# Grant BigQuery Admin role
gcloud projects add-iam-policy-binding $PROJECT_ID `
  --member="serviceAccount:virenesis-connector@$PROJECT_ID.iam.gserviceaccount.com" `
  --role="roles/bigquery.admin"

# Verify creation
gcloud iam service-accounts list
```
**Status:** ✅ Service account created with BigQuery permissions

---

#### Step 1.6: Generate and Download Service Account Key
```bash
# Create JSON key
gcloud iam service-accounts keys create "./service-account.json" `
  --iam-account="virenesis-connector@$PROJECT_ID.iam.gserviceaccount.com" `
  --project=$PROJECT_ID

# Verify file created
Test-Path "service-account.json"

# Contents look like:
# {
#   "type": "service_account",
#   "project_id": "your-project-id",
#   "private_key_id": "...",
#   ...
# }
```
**Status:** ✅ Service account key downloaded securely

---

#### Step 1.7: Create Local .env File
```bash
# Create .env file in project root
New-Item -ItemType File -Path ".env" -Force

# Add content (using PowerShell)
@"
GOOGLE_APPLICATION_CREDENTIALS=./service-account.json
GCP_PROJECT_ID=your-gcp-project-id
GCP_LOCATION=us-central1
"@ | Set-Content ".env" -Encoding UTF8
```

#### Step 1.8: Update .gitignore
```bash
# Ensure sensitive files are ignored
# File: .gitignore
service-account.json
.env
*.json
__pycache__/
*.pyc
.venv/
```
**Status:** ✅ Local environment fully configured, credentials secured

---

### PHASE 2: LOCAL TESTING & VALIDATION
**Tools Used:** Python, BigQuery connector script

#### Step 2.1: Set Environment Variables
```powershell
# Set credentials path
$env:GOOGLE_APPLICATION_CREDENTIALS = "./service-account.json"
$env:GCP_PROJECT_ID = "your-gcp-project-id"
$env:GCP_LOCATION = "us-central1"

# Verify environment variables
Write-Host $env:GOOGLE_APPLICATION_CREDENTIALS
Write-Host $env:GCP_PROJECT_ID
```
**Status:** ✅ Environment variables configured for this session

---

#### Step 2.2: Test SQL Discovery
```bash
# List all SQL files that will be executed
Get-ChildItem -Path "dags/sql" -Filter "*.sql" -Recurse | Sort-Object Name
```
**Expected Output:**
```
01_example_bigquery_view.sql
02_sample_ecommerce_data.sql (if exists)
...
```
**Status:** ✅ SQL files discovered in sorted order

---

#### Step 2.3: Execute Connector (Single File)
```powershell
# Test with single SQL file
python scripts/bigquery_connector.py `
  --project-id $env:GCP_PROJECT_ID `
  --sql-file dags/sql/01_example_bigquery_view.sql `
  --location $env:GCP_LOCATION
```

**Expected Output:**
```
Running SQL file: dags/sql/01_example_bigquery_view.sql
Executed 01_example_bigquery_view.sql in your-project-id (us-central1)
Returned rows: 1
```
**Status:** ✅ Connector successfully executed first query

---

#### Step 2.4: Execute Connector (Directory)
```powershell
# Execute all SQL files in directory
python scripts/bigquery_connector.py `
  --project-id $env:GCP_PROJECT_ID `
  --sql-dir dags/sql `
  --location $env:GCP_LOCATION
```

**Expected Output:**
```
Running SQL file: dags/sql/01_example_bigquery_view.sql
Executed 01_example_bigquery_view.sql in your-project-id (us-central1)
Returned rows: 1

Running SQL file: dags/sql/02_sample_ecommerce_data.sql
Executed 02_sample_ecommerce_data.sql in your-project-id (us-central1)
Returned rows: 1500
```
**Status:** ✅ All SQL files executed successfully locally

---

#### Step 2.5: Validate Python Code
```powershell
# Check syntax without running
python -m py_compile scripts/bigquery_connector.py

# If no error output, syntax is valid
Write-Host "✅ Python syntax valid"
```
**Status:** ✅ Code quality verified

---

### PHASE 3: GITHUB SETUP & SECRETS CONFIGURATION
**Tools Used:** GitHub Web UI, GitHub Secrets/Variables

#### Step 3.1: Navigate to GitHub Repository Settings
1. Go to: **GitHub.com → Your Repository → Settings**
2. Left sidebar: **Secrets and variables → Actions**

**Status:** ✅ On GitHub Secrets page

---

#### Step 3.2: Add Repository Secret (GCP_SERVICE_ACCOUNT_JSON)
1. Click **"New repository secret"** button
2. **Name:** `GCP_SERVICE_ACCOUNT_JSON`
3. **Value:** 
   - Open `service-account.json` locally
   - Copy **entire** JSON contents
   - Paste into GitHub secret
4. Click **"Add secret"**

**Verification:**
```
✅ GCP_SERVICE_ACCOUNT_JSON (marked as secret)
```
**Status:** ✅ GCP credentials securely stored in GitHub

---

#### Step 3.3: Add Repository Variables
**Variable 1 - GCP_PROJECT_ID:**
1. Click **"New repository variable"**
2. **Name:** `GCP_PROJECT_ID`
3. **Value:** `your-gcp-project-id`
4. Click **"Add variable"**

**Variable 2 - GCP_LOCATION:**
1. Click **"New repository variable"**
2. **Name:** `GCP_LOCATION`
3. **Value:** `us-central1`
4. Click **"Add variable"**

**Verification:**
```
✅ GCP_PROJECT_ID = your-gcp-project-id
✅ GCP_LOCATION = us-central1
```
**Status:** ✅ GitHub Actions workflow variables configured

---

### PHASE 4: GITHUB ACTIONS EXECUTION
**Tools Used:** GitHub Actions, Ubuntu Runner, Python

#### Step 4.1: Navigate to Actions Tab
1. Go to: **GitHub Repository → Actions tab**
2. Left sidebar: Click **"BigQuery Validate"** workflow
3. You should see the workflow definition

**Workflow File:** `.github/workflows/bigquery-validate.yml`

**Status:** ✅ Workflow discovered

---

#### Step 4.2: Trigger Workflow Manually
1. Click **"Run workflow"** button (right side)
2. Select branch: **main** (or your default branch)
3. Click **"Run workflow"** button
4. Wait for workflow to appear in the list (may take 5-10 seconds)

**Status:** ✅ Workflow triggered

---

#### Step 4.3: Monitor Workflow Execution
1. Click on the workflow run (latest at top)
2. Watch execution in real-time:
   - 🟡 Yellow = Running
   - 🟢 Green = Success
   - 🔴 Red = Failed

**Workflow Steps:**
1. ✅ Checkout repository (pull code)
2. ✅ Set up Python 3.11 (configure runtime)
3. ✅ Install dependencies (pip install -r requirements.txt)
4. ✅ Write GCP credentials file (create temp JSON)
5. ✅ Validate Python syntax (py_compile)
6. ✅ Run BigQuery connector (execute SQL files)

**Status:** ✅ Workflow execution monitored

---

#### Step 4.4: View Execution Logs
Click on each step to expand and see detailed logs:

```
Step: Run BigQuery connector
---
Running SQL file: dags/sql/01_example_bigquery_view.sql
Executed 01_example_bigquery_view.sql in your-project-id (us-central1)
Returned rows: 1

Running SQL file: dags/sql/02_sample_ecommerce_data.sql
Executed 02_sample_ecommerce_data.sql in your-project-id (us-central1)
Returned rows: 1500

✅ Workflow completed successfully
```

**Status:** ✅ Execution logs reviewed

---

### PHASE 5: APACHE AIRFLOW (CLOUD COMPOSER) SETUP
**Tools Used:** GCP Cloud Composer, Apache Airflow, gcloud CLI

#### Step 5.1: Create Cloud Composer Environment
```bash
# Set variables
$PROJECT_ID = "your-gcp-project-id"
$COMPOSER_ENV = "virenesis-composer"
$LOCATION = "us-central1"

# Create Composer environment (takes ~10-15 minutes)
gcloud composer environments create $COMPOSER_ENV `
  --location $LOCATION `
  --python-version 3 `
  --project $PROJECT_ID

# Monitor creation
gcloud composer environments describe $COMPOSER_ENV `
  --location $LOCATION `
  --project $PROJECT_ID
```

**Status:** ✅ Cloud Composer environment created (can take 10-15 min)

---

#### Step 5.2: Upload DAG to Cloud Composer
```bash
# Deploy the Airflow DAG
gcloud composer environments storage dags import `
  --environment=$COMPOSER_ENV `
  --location=$LOCATION `
  --source=dags/bigquery_pipeline_dag.py `
  --project=$PROJECT_ID

# Verify DAG uploaded
gcloud composer environments storage dags list `
  --environment=$COMPOSER_ENV `
  --location=$LOCATION `
  --project=$PROJECT_ID
```

**Expected Output:**
```
bigquery_pipeline_dag.py
```

**Status:** ✅ Airflow DAG deployed to Cloud Composer

---

#### Step 5.3: Access Airflow Web UI
```bash
# Get Airflow web server URL
gcloud composer environments describe $COMPOSER_ENV `
  --location=$LOCATION `
  --format="value(config.airflow_uri)" `
  --project=$PROJECT_ID

# Output: https://[unique-id].environments.googleusercontent.com
# Open in browser
```

**Status:** ✅ Airflow UI accessible

---

#### Step 5.4: Trigger DAG from Airflow UI
1. Open Airflow Web UI (link from step 5.3)
2. Search for DAG: **"bigquery_sql_pipeline"**
3. Click DAG name
4. Click **"Trigger DAG"** button (play icon)
5. Click **"Trigger"** in popup

**Status:** ✅ DAG triggered in Airflow

---

#### Step 5.5: Monitor DAG Execution
1. In Airflow UI, click on the latest run (under "Recent Task Instances")
2. Watch task progress:
   - ⏳ Running
   - ✅ Success
   - ❌ Failed

3. Click on task name for detailed logs
4. View BigQuery execution results

**Status:** ✅ DAG execution monitored

---

#### Step 5.6: Set Up Scheduled DAG Execution (Optional)
```python
# Edit dags/bigquery_pipeline_dag.py

# Change from:
schedule=None,  # Manual trigger

# Change to:
schedule="0 2 * * *",  # Run daily at 2 AM UTC
```

**Status:** ✅ DAG scheduled for automatic execution

---

### PHASE 6: MONITORING & VERIFICATION
**Tools Used:** BigQuery Console, Cloud Logging, GitHub Actions UI

#### Step 6.1: Verify BigQuery Queries Executed
1. Open **Google Cloud Console → BigQuery**
2. Click **"Query history"** in left sidebar
3. Filter by your project
4. Verify each SQL file executed:
   - Query text matches
   - Status: DONE
   - Execution time displayed

**Status:** ✅ BigQuery queries verified

---

#### Step 6.2: Check Cloud Logging
```bash
# View logs for recent executions
gcloud logging read "resource.type=cloud_composer_environment" `
  --project=$PROJECT_ID `
  --limit 20 `
  --format json
```

**Status:** ✅ Execution logs reviewed

---

#### Step 6.3: Add New SQL Files
1. Create new SQL file: `dags/sql/03_my_query.sql`
2. Add SQL content:
   ```sql
   SELECT COUNT(*) as row_count FROM my_table;
   ```
3. Commit to Git:
   ```bash
   git add dags/sql/03_my_query.sql
   git commit -m "Add new query: 03_my_query"
   git push origin main
   ```
4. Trigger workflow again
5. New SQL file automatically discovered and executed

**Status:** ✅ Scalable workflow verified

---

## 📊 Process Summary Table

| Phase | Tools Used | Duration | Key Actions |
|-------|-----------|----------|-------------|
| **1. Local Setup** | Python, Git, gcloud | 5-10 min | Virtual env, install deps, create service account |
| **2. Local Testing** | Python, BigQuery | 2-3 min | Test connector script, validate syntax |
| **3. GitHub Setup** | GitHub UI | 5 min | Add secrets, add variables |
| **4. GitHub Actions** | GitHub Actions, Ubuntu | 2-5 min | Trigger workflow, monitor execution |
| **5. Airflow Setup** | Cloud Composer, gcloud | 15-20 min | Create environment, upload DAG, trigger |
| **6. Monitoring** | BigQuery, Cloud Logging | 2-3 min | Verify execution, check logs |
| **TOTAL** | Multiple tools | **30-50 min** | Complete end-to-end setup |

---

## 🎯 Success Criteria Checklist

### Local Development
- [ ] Python 3.11 installed & virtual environment active
- [ ] Dependencies installed (google-cloud-bigquery)
- [ ] Service account JSON created & downloaded
- [ ] Local .env file configured
- [ ] Connector script runs successfully on single SQL file
- [ ] Connector script runs successfully on SQL directory

### GitHub Integration
- [ ] Repository secrets configured (GCP_SERVICE_ACCOUNT_JSON)
- [ ] Repository variables configured (PROJECT_ID, LOCATION)
- [ ] GitHub Actions workflow visible
- [ ] Workflow triggered successfully
- [ ] All steps completed (checkout, setup Python, install, validate, run)
- [ ] SQL execution logged and results visible

### Cloud Composer (Optional)
- [ ] Composer environment created
- [ ] DAG uploaded to Composer
- [ ] Airflow Web UI accessible
- [ ] DAG triggered successfully
- [ ] Task execution logged
- [ ] BigQuery results verified

### Data Quality
- [ ] All SQL files discovered in sorted order
- [ ] Query results match expectations
- [ ] No credentials leaked in logs
- [ ] Credentials properly managed via GitHub Secrets
- [ ] Service account has appropriate permissions

---

## 🔄 Maintenance & Iteration

### Adding SQL Files
```bash
# 1. Create SQL file
New-Item -ItemType File -Path "dags/sql/04_new_query.sql"

# 2. Write SQL query
@"
SELECT * FROM dataset.table LIMIT 100;
"@ | Set-Content "dags/sql/04_new_query.sql"

# 3. Commit to Git
git add dags/sql/04_new_query.sql
git commit -m "Add new SQL query"
git push

# 4. Trigger workflow
# GitHub Actions automatically picks up new file
# Airflow automatically syncs new DAG
```

### Updating Service Account Permissions
```bash
# Grant additional BigQuery roles if needed
gcloud projects add-iam-policy-binding $PROJECT_ID `
  --member="serviceAccount:virenesis-connector@$PROJECT_ID.iam.gserviceaccount.com" `
  --role="roles/bigquery.dataEditor"
```

### Rotating Service Account Keys
```bash
# Create new key
gcloud iam service-accounts keys create "service-account-new.json" `
  --iam-account="virenesis-connector@$PROJECT_ID.iam.gserviceaccount.com"

# Update GitHub secret with new JSON
# Delete old key
gcloud iam service-accounts keys delete OLD_KEY_ID `
  --iam-account="virenesis-connector@$PROJECT_ID.iam.gserviceaccount.com"
```

---

**Last Updated:** 2026-08-17  
**Difficulty Level:** Intermediate (DevOps/Data Engineering)  
**Estimated Time to Complete:** 30-50 minutes  
