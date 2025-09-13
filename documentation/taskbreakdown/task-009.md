# TASK-009: Document Database Connection

**ID:** TASK-009
**Status:** To Do
**Parent Feature:** FEAT-001 - Database Setup and Schema Definition

## Description
Document the process for connecting to the database for both local development and the deployed application. This includes specifying the required environment variables, such as `DATABASE_URL`, and providing an example `.env.example` file.

## Acceptance Criteria
- [ ] The main project `README.md` is updated with a section on database setup.
- [ ] The documentation clearly lists all required environment variables for database connection.
- [ ] An `.env.example` file is created in the backend project root with placeholder values for the database credentials.
- [ ] Instructions for setting up the local Docker-based PostgreSQL instance are included.

## Dependencies
- TASK-001: The database must be provisioned to get the connection string.