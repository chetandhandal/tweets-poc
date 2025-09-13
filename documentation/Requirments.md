# Requirements

## Functional Requirements

### Data Ingestion
- Import from Excel (XLSX) with streaming and chunked processing.
- Validate schema, cleanse data, and de-duplicate records.
- Convert data to columnar Parquet format for analytics.
- Persist raw import manifest and error logs.

### Storage and Query
- Store tweets in Parquet files.
- Maintain metadata, tagging, and taxonomy in SQLite.
- Support full-text and structured filtering.
- Enable sorting by time, author, engagement, and sentiment.
- Export filtered datasets (CSV/XLSX) and tag summaries.

### NLP and Tagging
- Perform batch semantic embeddings, intent detection, and tag recommendations.
- Enable human-in-the-loop review for a sampled subset; implement feedback loop to adjust prompts/rules.
- Support a pluggable taxonomy (create/edit tags, map rules, merge/split tags).

### UI/UX
- Provide a React grid with fast, virtualized tables.
- Enable quick filters and saved views.
- Include a tagging panel with confidence scores and bulk apply/undo functionality.
- Display progress dashboards for ingestion, NLP jobs, and accuracy checks.

### Integrations
- Support import/export of Excel files.
- Optionally integrate with S3/Azure Blob for large files.

### Monitoring & Audit
- Maintain job logs and metrics for import time, query latency, and NLP throughput.
- Track errors and provide an audit trail for tag changes and exports.

## Non-Functional Requirements

- **Performance:** Typical filters and sorts on 25M tweets complete in under 2 seconds; batch NLP throughput ≥ 50 tweets/sec (API bound).
- **Scalability:** Design for 100M+ tweets by sharding Parquet sets and scaling compute; allow for optional cloud DB in the future.
- **Availability:** 99.9% uptime during the POC demo window.
- **Security & Compliance:** GDPR-compliant, PII minimization, encryption at rest/in transit, secure secrets management, adherence to Twitter TOS.
- **Reliability:** Support resumable ingestion and NLP jobs; ensure idempotent workers.
- **Observability:** Provide request logs, job logs, key metrics, and error alerts via email.

## Data Model (Logical)

- **Tweet** (`id`, `author_id`, `created_at`, `text`, `lang`, `metrics_json`, `source_file_id`, `hash`)
- **Tags** (`tag_id`, `name`, `description`, `parent_tag_id`, `active`)
- **Tweet_Tags** (`tweet_id`, `tag_id`, `confidence`, `assigned_by`, `assigned_at`, `rationale`)
- **NLP_Results** (`tweet_id`, `intent`, `sentiment`, `entities_json`, `embedding_ref`, `model_meta`)
- **Import_Files** (`file_id`, `path`, `status`, `row_count`, `errors_json`, `started_at`, `finished_at`)
- **Views/Snapshots** for read-optimized dashboards

## Acceptance Criteria

- Successfully import 25M tweets; provide evidence of row counts, error rates, and processing time.
- Typical filters (e.g., text contains X, date range, tag IN, sentiment) execute in under 2 seconds.
- Sample validation (e.g., 1,000 tweets) demonstrates ≥90% NLP/intent accuracy.
- Tagging automation covers ≥80% of tweets with reviewer confidence >0.7.
- Achieve ≥80% positive user feedback from pilot users.