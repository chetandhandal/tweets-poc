# TASK-008: Create Vector Index

**ID:** TASK-008
**Status:** To Do
**Parent Feature:** FEAT-001 - Database Setup and Schema Definition

## Description
Create a vector index on the `embedding` column of the `tweets` table. This index is essential for performing fast Approximate Nearest Neighbor (ANN) searches, which is the foundation of semantic search. An appropriate algorithm like HNSW (Hierarchical Navigable Small World) should be used.

## Acceptance Criteria
- [ ] A `CREATE INDEX` statement using `pgvector`'s syntax is written for the `embedding` column.
- [ ] The index is configured with an appropriate algorithm (e.g., `USING hnsw`) and distance metric (e.g., `cosine_ops`).
- [ ] The script is added to the database schema setup process.

## Dependencies
- TASK-004: The `tweets` table with a vector column must be created.
- TASK-002: The `pgvector` extension must be enabled.

## Notes
- This is a core requirement from **ADR 001** and is critical for the semantic analysis features of the application.