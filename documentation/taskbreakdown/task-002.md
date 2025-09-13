# TASK-002: Create Database and Enable pgvector

**ID:** TASK-002
**Status:** Done
**Assignee:** Deepak Tewatia
**Parent Feature:** [FEAT-001 - Database Setup and Schema Definition](../FeatureAndTask.md#feat-001---database-setup-and-schema-definition)

## Description

Connect to the newly provisioned PostgreSQL cluster and create the main application database. Once the database is created, enable the `pgvector` extension, which is critical for semantic search capabilities.

## Acceptance Criteria

- [x] A database (e.g., `railway`) is created within the provisioned cluster.
- [x] The `pgvector` extension is successfully enabled in the database. This can be verified by running `CREATE EXTENSION IF NOT EXISTS vector;` and checking for errors.

## Dependencies

- TASK-001: The Railway PostgreSQL cluster must be provisioned and accessible.

## Notes

- The `pgvector` extension is a key requirement from **ADR 001** to support vector operations for semantic search.
