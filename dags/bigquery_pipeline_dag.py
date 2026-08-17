from __future__ import annotations

from datetime import datetime

from airflow import DAG
from airflow.operators.bash import BashOperator


with DAG(
    dag_id="bigquery_sql_pipeline",
    start_date=datetime(2024, 1, 1),
    schedule=None,
    catchup=False,
    tags=["bigquery", "sql", "manual"],
) as dag:
    run_sql = BashOperator(
        task_id="run_bigquery_sql",
        bash_command=(
            "python scripts/bigquery_connector.py "
            "--project-id ${GCP_PROJECT_ID} "
            "--sql-dir dags/sql "
            "--location ${GCP_LOCATION}"
        ),
    )

    run_sql
