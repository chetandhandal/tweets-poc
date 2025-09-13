# TASK-004: Write SQL Schema for `tweets` Table

**ID:** TASK-004
**Status:** To Do
**Parent Feature:** FEAT-001 - Database Setup and Schema Definition

## Description
Write the `CREATE TABLE` SQL script for the `tweets` table. The schema must include all necessary columns to store tweet data, such as content, author, and timestamps, as well as a dedicated vector column for NLP embeddings.

## Acceptance Criteria
- [ ] A SQL script (`create_tweets_table.sql`) is created and committed to the repository.
- [ ] The script defines the `tweets` table.
- [ ] The schema includes columns for tweet content, author, timestamps, and other relevant metadata from the source Excel files.
- [ ] The schema includes a `vector` column of the appropriate type to be used with `pgvector`.
- [ ] The script is executable against the PostgreSQL database.

## Dependencies
- TASK-002: The database must be created and `pgvector` enabled.

## Notes
- This schema is a critical part of the database setup and will be used by the data import process (TASK-003) and the backend application.