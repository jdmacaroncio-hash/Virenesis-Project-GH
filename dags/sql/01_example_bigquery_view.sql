CREATE OR REPLACE TABLE `virenesis.my_expense.github_activity_test` AS
WITH generated_ids AS (
  SELECT ROW_NUMBER() OVER() AS row_id
  FROM UNNEST(GENERATE_ARRAY(1, 20000))
),
lookup_data AS (
  SELECT
    [
      'virenesis/dataops-orchestrator',
      'virenesis/bigquery-composer-sync',
      'virenesis/core-api-engine',
      'virenesis/mobile-tracker-app',
      'virenesis/cloud-functions-auth',
      'virenesis/marketing-attribution-etl'
    ] AS repos,
    ['public', 'private', 'private', 'internal'] AS visibilities,
    ['PushEvent', 'PullRequestEvent', 'WorkflowRunEvent', 'WorkflowRunEvent', 'IssuesEvent', 'ReleaseEvent'] AS event_types,
    ['main', 'develop', 'feature/data-pipeline', 'feature/oauth2-fix', 'hotfix/bom-sanitization', 'release/v1.4.0'] AS branches,
    ['success', 'success', 'success', 'failure', 'cancelled', 'timed_out'] AS statuses,
    ['production', 'staging', 'development', 'none'] AS environments
),
base_events AS (
  SELECT
    g.row_id,
    TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL CAST(FLOOR(RAND() * 365 * 86400) AS INT64) SECOND) AS event_timestamp,
    l.repos[OFFSET(CAST(FLOOR(RAND() * ARRAY_LENGTH(l.repos)) AS INT64))] AS repository_name,
    l.visibilities[OFFSET(CAST(FLOOR(RAND() * ARRAY_LENGTH(l.visibilities)) AS INT64))] AS repository_visibility,
    CONCAT('dev_', FORMAT('%04d', CAST(FLOOR(RAND() * 450) + 1 AS INT64))) AS actor_id,
    l.event_types[OFFSET(CAST(FLOOR(RAND() * ARRAY_LENGTH(l.event_types)) AS INT64))] AS event_type,
    l.branches[OFFSET(CAST(FLOOR(RAND() * ARRAY_LENGTH(l.branches)) AS INT64))] AS branch_name,
    l.statuses[OFFSET(CAST(FLOOR(RAND() * ARRAY_LENGTH(l.statuses)) AS INT64))] AS workflow_status,
    l.environments[OFFSET(CAST(FLOOR(RAND() * ARRAY_LENGTH(l.environments)) AS INT64))] AS environment
  FROM generated_ids g
  CROSS JOIN lookup_data l
)
SELECT
  CONCAT('GH-', FORMAT('%08d', row_id)) AS event_id,
  event_timestamp,
  repository_name,
  repository_visibility,
  actor_id,
  event_type,
  branch_name,
  IF(event_type IN ('PushEvent', 'PullRequestEvent'), CAST(FLOOR(1 + RAND() * 12) AS INT64), 0) AS commit_count,
  IF(event_type IN ('PushEvent', 'PullRequestEvent'), CAST(FLOOR(5 + RAND() * 1250) AS INT64), 0) AS additions,
  IF(event_type IN ('PushEvent', 'PullRequestEvent'), CAST(FLOOR(2 + RAND() * 450) AS INT64), 0) AS deletions,
  IF(event_type IN ('PushEvent', 'PullRequestEvent'), CAST(FLOOR(1 + RAND() * 35) AS INT64), 0) AS changed_files,
  IF(event_type = 'PullRequestEvent', ROUND(15.0 + (RAND() * 2800.0), 2), NULL) AS pr_review_duration_mins,
  workflow_status,
  CAST(FLOOR(25 + (RAND() * 950)) AS INT64) AS workflow_duration_sec,
  environment,
  TO_JSON(STRUCT(
    IF(RAND() > 0.4, 'ubuntu-latest', 'self-hosted-windows') AS runner_os,
    IF(RAND() > 0.5, 'x64', 'arm64') AS runner_arch,
    IF(workflow_status = 'failure', 'Timeout or Syntax/Compilation Error', NULL) AS failure_reason,
    CAST(FLOOR(1 + RAND() * 8) AS INT64) AS jobs_executed
  )) AS cicd_metadata
FROM base_events;
