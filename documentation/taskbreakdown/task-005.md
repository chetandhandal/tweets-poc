# TASK-005: Write SQL Schema for `tags` Table

**ID:** TASK-005
**Status:** To Do
**Parent Feature:** FEAT-001 - Database Setup and Schema Definition

## Description
Write the `CREATE TABLE` SQL script for the `tags` table. This table will store the user-defined tags (codes) that can be applied to tweets. A join table (e.g., `tweet_tags`) should also be created to manage the many-to-many relationship between tweets and tags.

## Acceptance Criteria
- [ ] A SQL script (`create_tags_table.sql`) is created and committed to the repository.
- [ ] The script defines a `tags` table to store tag information (e.g., tag name, description).
- [ ] The script defines a `tweet_tags` join table with foreign keys to the `tweets` and `tags` tables.
- [ ] The script is executable against the PostgreSQL database.

## Dependencies
- TASK-004: The `tweets` table schema must be defined.