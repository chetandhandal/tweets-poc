## 1. Architecture Rationale (Trade-offs)

- **SQLite vs. Columnar:**  
  SQLite alone may struggle with analytical scans at 25M records. DuckDB with Parquet provides columnar speed and embedded simplicity. Use SQLite for transactional/control plane (tags, jobs). This is the most practical approach for a 3-week POC.

- **Cloud DB Later:**  
  Clean abstraction enables migration to Postgres or a data warehouse (e.g., BigQuery, Snowflake) beyond the POC.

- **NLP:**  
  Use an external LLM (e.g., Gemini) for semantic enrichment and intent detection to save model ops time. Add lightweight rules to boost precision and manage costs. Cache outputs.

---

## 2. System Context (C1)

- **Users:** Analysts/Researchers interact via a Web UI.
- **System Flow:**  
  - Import Excel files  
  - Process to Parquet  
  - Analyze with DuckDB  
  - Enrich via NLP API  
  - Persist metadata in SQLite  
  - Export results  
  - (Optional) Use object storage for large files

---

## 3. Containers (C2)

- **Frontend (React):**  
  Virtualized grid, filters, tag management, job/status dashboards.

- **API Gateway & Command/Query Service (Node.js, Express, CQRS):**  
  - **Commands:** Import start, NLP batch jobs, tag operations  
  - **Queries:** Filter/sort, aggregates, exports, dashboards

- **Ingestion/ETL Worker (Node.js):**  
  Stream XLSX → CSV/Parquet, validate, compute hashes, write manifests, enqueue NLP.

- **NLP Orchestrator (Node.js):**  
  Batch texts, call external LLM (Gemini API), optional embeddings, throttle/retry, cache.

- **Analytics Engine (DuckDB embedded):**  
  Query Parquet directly, pushdown filters, create materialized views as needed.

- **Control Plane DB (SQLite):**  
  Tags, mappings, jobs, audit, Tweet_Tags, NLP_Results metadata.

- **Object Storage (Local disk/S3/Azure Blob):**  
  Store large Parquet files and artifacts.

- **Monitoring:**  
  Structured logs, basic throughput/latency metrics, email alerts.

---

## 4. Key Components (C3, within services)

- **API Service:**  
  - *Command Handlers:* ImportCommand, RunNLPBatchCommand, ApplyTagsCommand  
  - *Query Handlers:* TweetQuery (filter/sort), TagSummaryQuery, ExportQuery  
  - *Other:* Token-based AuthN (simple for POC), rate limiting on heavy endpoints

- **ETL Worker:**  
  XLSXStreamer, SchemaValidator, Normalizer, ParquetWriter, ManifestRecorder

- **NLP Orchestrator:**  
  BatchScheduler, PromptBuilder, ProviderClient (Gemini), ResultPostProcessor, Cache (SQLite table or optional Redis), CostTracker

- **Analytics (DuckDB):**  
  QueryBuilder (predicate pushdown), ViewManager (precomputed views), Index Hints (zone maps)

- **Frontend:**  
  DataGrid (virtualized), FilterBar, TagPanel, JobStatus, ExportWizard, ViewManager

---

## 5. Lower-level Design (C4, selected)

- **Backend Modules (Node mono-repo):**  
  - `packages/api`  
  - `packages/etl`  
  - `packages/nlp`  
  - `packages/shared` (types/schemas)  
  - `packages/infra` (docker, IaC-lite)

- **Data Access:**  
  - *Read model:* DuckDB SQL templates with parameterized filters (date, lang, text contains, tag join)  
  - *Write model:* SQLite via knex/prisma (simple migrations)

- **CQRS Split:**  
  - *Reads:* DuckDB over Parquet; joins to tag metadata via temp staging or pre-joined materialized Parquet tag maps (refreshed)  
  - *Writes:* Tag assignments, NLP results, job state in SQLite; periodic sync tasks to maintain a TagMap Parquet for fast joins

---

## 6. Data Flow

- **Ingestion:**  
  Excel → ETL (stream) → Parquet shards (e.g., 5–10M rows per file by month/lang) → Analytics via DuckDB

- **NLP:**  
  NLP Orchestrator processes batches (e.g., 512 tweets/batch), writes results to SQLite, emits TagMap updates → regenerate Parquet TagMap for fast querying

- **Query:**  
  UI queries hit API → DuckDB with filter pushdown → return paged rows + aggregates

---

## 7. Performance Plan

- Store tweets in Parquet, partitioned by year/month and language
- Use DuckDB vectorized execution and predicate pushdown; avoid `SELECT *` (project only needed columns)
- Maintain a compact TagMap Parquet keyed by tweet_id to avoid heavy cross-DB joins
- Virtualized grid + server-side pagination (keyset pagination on created_at, id)
- Precompute common aggregates (sentiment, tags by period)
- Target: sub-2s query time on a 25M dataset with warm cache; cold-cache up to ~3s

---

## 8. Security & Compliance

- TLS in transit; OS disk encryption and/or S3 SSE
- PII minimization: store only necessary fields; hash author_id if not needed for analysis
- Secrets via environment vault (GitHub Actions secrets for CI/CD); rotate keys
- GDPR: Data inventory, deletion on request (lookup by author_id hash map), export trace for audit
- Twitter policy adherence: retain only permissible fields; no redistribution of full content if restricted

---

## 9. Deployment

- Single VM on AWS EC2 or Azure VM
- Docker Compose services: api, etl, nlp, duckdb (embedded), sqlite (file volume), nginx (static), optional minio (S3-compatible) for local
- Basic monitoring via CloudWatch/Azure Monitor; alerts via email

---

## 10. Testing & QA

- **Unit tests:** ETL validators, query builders, tag rules
- **Integration:** Import-to-query happy paths; NLP batch with mock provider
- **Performance:** Load tests for typical filter mix; ensure <2s median
- **Accuracy:** Sampling-based validation (1k–5k labeled set); confusion matrix; adjust prompts/rules