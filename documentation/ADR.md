# ADR 001: Database Technology Selection

**Date:** 2025-09-10  
**Status:** Done

## Context

The platform must efficiently store, query, and update very large volumes of tweet data (25M+ records), support concurrent access, and scale as data and usage grow. In addition, the system should be able to support advanced features such as vector search for semantic analysis, and provide cost-effective, flexible operations (e.g., pausing the service when not in use).

## Decision

- Use **PostgreSQL with pgvector** hosted on Railway as the primary database for both the POC and future production phases.
- Initially, we considered Azure Cosmos DB for PostgreSQL, but Railway's PostgreSQL offering with pgvector provides a more cost-effective solution while meeting all our requirements.
- Railway's PostgreSQL service provides built-in vector operations through pgvector, which aligns with our requirements for semantic and intent-based search.
- Expected average monthly cost is estimated to be no more than $5-10 on Railway's starter plan, making this approach highly efficient for our needs.

## Consequences

- **Unified Technology Stack:** Simplifies the migration path from POC to production by using the same database technology, reducing future rework and risk.
- **Advanced Capabilities:** Natively supports vector search (`pgvector`), which is critical for the planned semantic analysis and NLP features. This avoids the need for a separate vector database.
- **Scalability:** Railway's PostgreSQL offering can handle high-volume data and concurrent access, meeting the project's scaling goals (25M+ records).
- **Cost-Effectiveness:** Railway's pricing model is more predictable and affordable compared to Azure Cosmos DB, while still providing enterprise-grade features.

- **Development Overhead:** Introduces slightly more complexity for local development environments compared to an embedded database like SQLite.
  - **Mitigation:** This can be easily managed by providing a `docker-compose` file for developers to run a local PostgreSQL instance.
- **Operational Management:** Requires basic cloud resource management, though simpler than Azure Cosmos DB's infrastructure.

## Alternatives Considered

### Azure Cosmos DB for PostgreSQL

- **Description:** Initially considered as the primary database solution due to its enterprise features and scalability.
- **Reason for Rejection:** While powerful, the cost structure ($15-20/month) and operational complexity were deemed unnecessary for our current scale. Railway's PostgreSQL offering provides all needed features at a fraction of the cost.

### SQLite

- **Description:** A lightweight, serverless, file-based database. It was initially considered for the POC due to its simplicity and zero-cost setup.
- **Reason for Rejection:** SQLite lacks the concurrency, scalability, and advanced vector search capabilities required for the project's core objectives. While simple for a POC, it would necessitate a costly and complex migration to a different database system for production.

---

# ADR 002: Frontend Technology Selection

**Date:** 2025-09-08
**Status:** Done

## Context

The project requires a web-based user interface to allow data analysts to upload files, apply filters, view data, and manage tags. The `Overview.md` document identifies React and Streamlit as potential options. The chosen technology must enable rapid development for the POC while providing a solid foundation for a scalable and user-friendly production application.

## Decision

We will use **React** for the frontend application, complemented by the **shadcn/ui** component library.

## Consequences

- **Accelerated Development:** The team possesses strong existing expertise in React, which significantly reduces the learning curve and allows us to build the UI quickly and efficiently.
- **High-Quality UI:** `shadcn/ui` provides a set of accessible, composable, and unstyled components. This allows for rapid assembly of a professional and custom-tailored user interface without the constraints of a traditional component library.
- **Strong Ecosystem:** React's mature ecosystem provides a wide range of libraries for advanced features like data grids, charting, and state management, which will be beneficial as the application grows.
- **Scalability to Production:** Choosing React provides a clear and robust path from the initial POC to a full-featured, maintainable production application, avoiding a potential rewrite if a simpler framework were chosen initially.
- **Slightly Higher Initial Complexity:** Compared to a Python-native framework like Streamlit, setting up a React development environment involves a separate toolchain (Node.js, npm/yarn). However, this is a standard practice for modern web development and is well within the team's capabilities.

## Alternatives Considered

### Streamlit

- **Description:** A Python framework that enables rapid development of data-centric web applications directly from Python scripts.
- **Reason for Rejection:** While Streamlit is excellent for creating simple dashboards and internal tools very quickly, it offers less control over layout, component styling, and complex user interactions. Given the goal of building a polished and scalable user-facing application, React provides a more flexible and powerful foundation. The team's deep expertise in React negates the "speed" advantage that Streamlit might offer to a team less familiar with frontend development.

---

# ADR 003: Backend Technology and Architectural Pattern Selection

**Date:** 2025-09-09
**Status:** Done

## Context

The system requires a backend API service to handle business logic, manage data, and serve as the intermediary between the frontend and the database. The `Overview.md` initially suggested a Python-based stack (FastAPI/Flask) with a traditional architecture. However, the project's requirements involve distinct operation types: complex, state-changing **commands** (e.g., importing a 25M-row file, applying tags) and high-performance **queries** (e.g., filtering, searching). This presents an opportunity to evaluate an architectural pattern better suited for such a separation.

## Decision

We will build the API / Backend Service using **Node.js** with the **Express.js** framework. We will structure the application using the **Command Query Responsibility Segregation (CQRS)** pattern.

## Consequences

- **Pattern Evaluation:** This provides a valuable opportunity for the team to gain hands-on experience with the CQRS pattern in a controlled POC environment, assessing its flexibility and benefits compared to the traditional MVC pattern.
- **Optimized Performance:** CQRS allows for the separation and independent optimization of read (query) and write (command) paths. The read model can be tailored for extremely fast queries to meet the sub-2-second response time goal, while the command model can handle complex business logic without impacting query performance.
- **Enhanced Scalability:** The command and query services can be scaled independently. If the application becomes read-heavy, we can scale the query-side resources without over-provisioning the command side.
- **Unified Language Stack:** Using Node.js for the backend and React for the frontend creates a consistent JavaScript/TypeScript ecosystem, which can improve developer productivity and allow for potential code sharing.
- **Increased Architectural Complexity:** CQRS is inherently more complex than a standard MVC architecture. It requires separate models and logic for commands and queries, which adds some initial development overhead, especially for a POC.
- **Deviation from Python Data Science Ecosystem:** This decision moves the primary backend away from Python, which has a rich ecosystem for data science (Pandas, Dask).
  - **Mitigation:** For heavy NLP and data processing tasks, the Node.js API will delegate jobs to the Python-based "Data Processing Worker" (as defined in the C4 diagram). This creates a hybrid system that leverages the best of both ecosystems.

## Alternatives Considered

### Python (FastAPI) with MVC Pattern

- **Description:** The initially considered approach. This involves using a standard Python web framework and a monolithic Model-View-Controller architecture where the same models are used for both reading and writing data.
- **Reason for Rejection:** While this is a familiar and proven pattern, the team's primary goal for the backend was to use the POC as a vehicle to explore a more modern, scalable architecture. The potential performance and scalability benefits of CQRS were deemed worth the exploration, and the desire to learn and evaluate this new pattern was a key driver for the decision.

---

# ADR 004: Backend Folder Structure for CQRS Pattern

**Date:** 2025-09-10
**Status:** Done

## Context

Following the decision in ADR 003 to adopt the Command Query Responsibility Segregation (CQRS) pattern, we need a well-defined folder structure. This structure must enforce the separation of commands (writes) and queries (reads), promote maintainability, and provide a clear organization that helps developers navigate the codebase and understand the architecture.

## Decision

We will adopt a domain-centric folder structure that explicitly organizes the application by its CQRS components. The primary business logic will be organized under a `domains` directory, with subdirectories for each logical component of the CQRS pattern.

The proposed structure is as follows:

```
/src
├── api/
│   ├── controllers/
│   │   └── tweet.controller.js  # Thin controller, dispatches commands/queries
│   ├── middlewares/
│   └── routes/
│       └── tweet.routes.js      # Defines API endpoints
├── domains/
│   └── tweets/                  # Business domain (e.g., tweets, users)
│       ├── commands/
│       │   ├── create-tweet.command.js    # DTO for the create operation
│       │   └── create-tweet.handler.js    # Business logic for the command
│       │   └── ... (other commands and handlers)
│       ├── queries/
│       │   ├── get-all-tweets.query.js    # DTO for the query operation
│       │   └── get-all-tweets.handler.js  # Business logic for the query
│       │   └── ... (other queries and handlers)
│       ├── model/
│       │   ├── tweets.model.js       # Lean DTO/schema for query results
│       │   repository/
│           ├── tweets.repository.js # Handles writes (e.g., using an ORM)
├── core/
│   ├── config/                    # Environment variables, etc.
│   └── utils/                     # Shared utility functions
├── app.js                         # Express app setup, middleware registration
└── server.js                      # HTTP server initialization
```

A detailed class diagram illustrating the interactions between these components can be found in the Backend Code C4 Diagram.

## Consequences

- **Architectural Clarity:** The folder structure directly mirrors the CQRS pattern, making the architecture explicit and easy to understand. Developers can immediately see where to find or add logic for read vs. write operations.
- **High Cohesion, Low Coupling:** All files related to a specific command or query are co-located, making features easier to develop and maintain.
- **Enforces Best Practices:** It naturally guides developers to keep controllers thin and place business logic within handlers, adhering to the principles decided in ADR 003.
- **Increased Boilerplate:** Compared to a simple MVC structure, this approach requires more files and folders to implement a single feature. This is a deliberate trade-off for architectural clarity.

## Alternatives Considered

- **Standard MVC/Layered Structure:** A traditional structure with top-level folders like `controllers`, `services`, and `models`.
- **Reason for Rejection:** While familiar, this pattern does not enforce the strict read/write separation that is the primary goal of adopting CQRS. It often leads to "fat models" and "fat controllers" that handle both read and write logic, which is what we aim to avoid. The chosen structure is a direct implementation of the architectural decision made in ADR 003.
