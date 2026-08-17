#!/usr/bin/env python3
import argparse
import codecs
import json
import os
from pathlib import Path

from google.cloud import bigquery
from google.oauth2 import service_account


def _strip_bom_bytes(data: bytes) -> bytes:
    if data.startswith(codecs.BOM_UTF8):
        return data[len(codecs.BOM_UTF8) :]
    return data


def _discover_sql_files(sql_target: str) -> list[Path]:
    target = Path(sql_target)
    if target.is_file():
        return [target]
    if target.is_dir():
        files = sorted(target.rglob("*.sql"), key=lambda p: str(p).replace("\\", "/"))
        return files
    raise FileNotFoundError(f"SQL target not found: {target}")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Run SQL files against BigQuery")
    parser.add_argument("--project-id", required=True, help="GCP project ID")
    parser.add_argument("--sql-file", help="Single SQL file to run")
    parser.add_argument("--sql-dir", help="Directory containing SQL files to run recursively")
    parser.add_argument("--location", default="US", help="BigQuery location")
    return parser.parse_args()


def main() -> None:
    args = parse_args()

    if args.sql_file and args.sql_dir:
        raise ValueError("Use either --sql-file or --sql-dir, not both.")
    if not args.sql_file and not args.sql_dir:
        raise ValueError("Provide either --sql-file or --sql-dir.")

    sql_targets = [args.sql_file] if args.sql_file else [args.sql_dir]
    sql_files = []
    for target in sql_targets:
        sql_files.extend(_discover_sql_files(target))

    credentials_path = os.environ.get("GOOGLE_APPLICATION_CREDENTIALS")
    if credentials_path and Path(credentials_path).exists():
        p = Path(credentials_path)
        raw = p.read_bytes()
        if raw.startswith(codecs.BOM_UTF8):
            p.write_bytes(_strip_bom_bytes(raw))
        credentials = service_account.Credentials.from_service_account_file(str(p))
        client = bigquery.Client(project=args.project_id, credentials=credentials, location=args.location)
    else:
        client = bigquery.Client(project=args.project_id, location=args.location)

    for sql_path in sql_files:
        query_text = sql_path.read_text(encoding="utf-8-sig")
        print(f"Running SQL file: {sql_path}")
        job = client.query(query_text)
        result = job.result()
        print(f"Executed {sql_path.name} in {args.project_id} ({args.location})")
        print(f"Returned rows: {getattr(result, 'total_rows', 'unknown')}")


if __name__ == "__main__":
    main()
