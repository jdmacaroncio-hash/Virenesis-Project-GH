# Virenesis BigQuery Connector

This repository contains a GitHub-based BigQuery validation flow similar to the Azure DevOps setup.

## What is included

- `scripts/bigquery_connector.py` — executes SQL files against BigQuery
- `.github/workflows/bigquery-validate.yml` — manual GitHub Action for validation
- `dags/sql/` — SQL files stored in source control
- `dags/bigquery_pipeline_dag.py` — optional Airflow DAG for Composer-style execution

## Manual workflow

1. Add a repository secret named `GCP_SERVICE_ACCOUNT_JSON`
2. Add repository variables for `GCP_PROJECT_ID` and `GCP_LOCATION`
3. Run the workflow manually from the GitHub Actions tab

## Example local run

```bash
python -m pip install -r requirements.txt
export GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json
python scripts/bigquery_connector.py --project-id my-project --sql-dir dags/sql --location us-central1
```

## SQL discovery behavior

The connector scans all `.sql` files under `dags/sql` recursively and runs them in sorted order.
