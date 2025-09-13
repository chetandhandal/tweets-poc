# FEAT-001 - Database Setup and Schema Definition

**ID:** FEAT-001  
**Status:** IN-PROGRESS
**Assign:** Deepak Tewatia

**Description:**  
Set up and configure the Railway PostgreSQL database with pgvector as the primary data store for the application. This includes:

- Provisioning the database instance
- Defining schemas for tweet data and tags (Class Diagram)
- Enabling required extensions such as `pgvector` (see ADR 001)

**Acceptance Criteria:**

- [x] Railway PostgreSQL database is provisioned and accessible
- [x] Database is created and ready to use
- [x] `pgvector` extension is enabled in the database
- [ ] SQL scripts for creating the `tweets` and `tags` tables are written and committed to the repository
- [ ] `tweets` table schema includes columns for tweet content, author, timestamps, and a vector column for embeddings
- [ ] `tags` table schema is defined to store user-created tags
- [ ] Connection strings and credentials are securely stored and accessible to the backend service (e.g., via environment variables)
- [ ] Local development setup using Docker is available

**Tasks:**

1. **Provisioning**
   - ✅ TASK-001: Provision Railway PostgreSQL database with pgvector extension
   - ✅ TASK-002: Verify database connection and pgvector functionality
2. **Schema Definition**
   - TASK-003: Import data in `tweets` table, form excel
   - TASK-004: Write the SQL schema definition script for the `tweets` table, including the vector column
   - TASK-005: Write the SQL schema definition script for the `tags` table and any necessary join tables
   - TASK-006: Create a Class Diagram for our schema
   - TASK-007: Create standard database indexes on key query columns to optimize filtering and sorting.
   - TASK-008: Create a vector index on the `embedding` column using an appropriate algorithm (e.g., HNSW) to accelerate semantic search.
3. **Documentation**
   - TASK-009: Document the connection process and required environment variables (e.g., `DATABASE_URL`) in the project's README

---

# FEAT-002 - Create UI Mockups

**ID:** FEAT-002  
**Status:** To Do

**Description:**  
Create static HTML mockups for the key user interfaces of the web application. These mockups will serve as a visual guide for the frontend development, ensuring the layout and user flow are established before implementation. The design should follow the principles of `shadcn/ui` as decided in ADR 002.

**Acceptance Criteria:**

- [ ] A static HTML mockup for the main dashboard/data grid view is created.
- [ ] A static HTML mockup for the file upload interface (e.g., a modal or a dedicated page) is created.
- [ ] A static HTML mockup for the tweet tagging/categorization interface is created.
- [ ] Mockups are responsive and provide a clear visual representation of the final UI.
- [ ] The design aesthetic is clean, modern, and consistent with `shadcn/ui` components (e.g., buttons, tables, modals).

**Tasks:**

1. **Dashboard Mockup**
   - TASK-010: Design the layout for the main data grid, including columns, filtering controls, and pagination.
2. **Tagging Mockup**
   - TASK-011: Design the interface for applying and managing tags on selected tweets.
3. **Review**
   - TASK-012: Consolidate mockups into a single reviewable format and gather team feedback.

---

# FEAT-003 - Project Scaffolding and CI/CD Setup

**ID:** FEAT-003
**Status:** To Do

**Description:**
This feature covers the initial setup for both the frontend and backend projects, as well as the creation of basic Continuous Integration (CI) pipelines. The goal is to establish a solid foundation for development based on the architectural decisions in ADRs 002, 003, and 004.

**Acceptance Criteria:**

- [ ] A runnable React frontend application is created with a "Hello World" page.
- [ ] `shadcn/ui` is initialized in the frontend project, and necessary libraries are installed.
- [ ] A Node.js backend project is created with the CQRS folder structure defined in ADR 004.
- [ ] A basic CI pipeline (e.g., lint, build) is configured for the frontend project.
- [ ] A basic CI pipeline (e.g., lint, build) is configured for the backend project.

**Tasks:**

1.  **Frontend Setup**
    - TASK-013: Initialize a new React project and create a simple "Hello World" template.
    - TASK-014: Install and configure `shadcn/ui` and other essential libraries.
2.  **Backend Setup**
    - TASK-015: Create the backend project folder and scaffold the CQRS directory structure as defined in ADR 004.
3.  **CI/CD**
    - TASK-016: Create a GitHub Actions workflow for the frontend to run on pull requests (lint, test, build).
    - TASK-017: Create a GitHub Actions workflow for the backend to run on pull requests (lint, test, build).

---

# FEAT-004 - Frontend Component Implementation

**ID:** FEAT-004
**Status:** To Do

**Description:**
This feature covers the implementation of the core React components based on the UI mockups from `FEAT-002`. The goal is to build a functional frontend that allows users to interact with the system, using `shadcn/ui` components as a foundation.

**Acceptance Criteria:**
TODO

**Tasks:**
TODO

---

# FEAT-005 - Backend API Implementation

**ID:** FEAT-005
**Status:** To Do

**Description:**
Implement the backend API using Node.js/Express and the CQRS pattern (ADR-003, ADR-004). This involves creating comprehensive API documentation and then building the endpoints required by the frontend components defined in `FEAT-004`.

**Acceptance Criteria:**

- [ ] Comprehensive API documentation is available in the `documentation` directory, detailing all endpoints, request/response formats, and error handling.

**Tasks:**

1.  **API Design & Documentation**
    - TASK-024: Author a detailed API documentation markdown file in the `documentation` folder, covering all planned endpoints, parameters, and expected behaviors.
