# TASK-015: Scaffold Backend CQRS Structure (with Swagger and Prisma Support)

**ID:** TASK-015
**Status:** To Do
**Parent Feature:** FEAT-003 - Project Scaffolding and CI/CD Setup

## Summary
Create the initial Node.js + Express backend service skeleton using a domain-centric CQRS structure. The scaffold must mirror the decisions in **ADR 003** (CQRS with Node.js/Express) and **ADR 004** (folder structure), while aligning with POC goals and constraints in **Overview.md** and system design in **Architectire.md**.
**Additionally, integrate Swagger (OpenAPI) support for API documentation, set up Prisma for database access, and create a README.md with setup instructions.**

## Rationale
- From **ADR 003**, we are adopting CQRS to separate write-heavy commands (imports, tagging, NLP jobs) from read-heavy queries (filter/sort/aggregates) for performance and scalability.
- From **ADR 004**, we standardize a domain-centric structure that enforces thin controllers and keeps business logic inside command/query handlers.
- From **Overview.md** and **Architectire.md**, the POC targets sub-2s queries on 25M rows, using DuckDB + Parquet for reads and SQLite for transactional metadata. The scaffold should cleanly separate these concerns and provide a clear runway for future implementation.
- **Prisma** is being introduced to provide a modern, type-safe ORM for interacting with the database.

## Scope
Scaffold ONLY. No business logic, DB connections, or external integrations. Provide a runnable Express bootstrap and empty directories with placeholders that reflect CQRS and domain boundaries.

## Target Output (Directory Tree)
The backend must live at `backend/` with the following minimum structure (JavaScript; TypeScript may be added later without changing the layout):
```
backend/
├── prisma/
│   └── schema.prisma
├── package.json
├── .env.example
├── src/
│   ├── app.js                  # Express app setup, middleware registration
│   ├── server.js               # HTTP server bootstrap (reads PORT)
│   ├── api/
│   │   ├── controllers/
│   │   │   └── tweet.controller.js       # Thin controller; dispatches to handlers
│   │   ├── middlewares/
│   │   │   └── .gitkeep
│   │   └── routes/
│   │       └── tweet.routes.js          # API endpoints
│   ├── core/
│   │   ├── config/
│   │   │   └── index.js                 # Env loading, app-level config
│   │   └── utils/
│   │       └── .gitkeep
│   └── domains/
│       └── tweets/
│           ├── commands/
│           │   ├── create-tweet.command.js    # DTO for write op
│           │   └── create-tweet.handler.js    # Command handler (placeholder)
│           ├── queries/
│           │   ├── get-all-tweets.query.js    # DTO for read op
│           │   └── get-all-tweets.handler.js  # Query handler (placeholder)
│           ├── model/
│           │   └── tweets.model.js            # Lean DTO/schema for query responses
│           └── repository/
│               └── tweets.repository.js       # Write model repository (placeholder)
└── README.md
```

Note: Use `.gitkeep` in empty directories to ensure they are committed.

## Minimum Bootstrap Behavior
- `npm start` runs the server on `process.env.PORT || 3001`.
- A `GET /health` route responds with `{ status: "ok" }`.
- A placeholder tweets route is mounted at `/api/tweets` with no business logic.

## Acceptance Criteria
- [ ] `backend/` directory exists with initialized `package.json` and `src/` structure as shown above.
- [ ] Files present for app bootstrap (`src/app.js`, `src/server.js`) and minimal config (`src/core/config/index.js`).
- [ ] CQRS directories and placeholder files exist for at least one domain (`tweets`) covering `commands`, `queries`, `model`, `repository` per **ADR 004**.
- [ ] API layer exists with `controllers`, `routes`, and `middlewares` directories; `tweet.controller.js` and `tweet.routes.js` are created.
- [ ] `.env.example` includes `PORT=3001` and a placeholder for future DB config (e.g., `DATABASE_URL=`) without any secrets.
- [ ] `npm start` successfully boots an Express server and `GET /health` returns HTTP 200 with `{ status: "ok" }`.
- [ ] Empty directories include `.gitkeep` where needed so the structure is committed.
- [ ] `prisma/schema.prisma` is created.
- [ ] `backend/README.md` exists and contains instructions on how to set up, run, and use Prisma with the project.

## Non-Goals (for this task)
- Database wiring (DuckDB/Parquet for reads; SQLite for writes) — to be implemented in follow-up tasks.
- Business logic for commands/queries.
- AuthN/Z, rate limiting, observability stacks.

## Implementation Notes (tie-ins to ADRs & Architecture)
- Keep controllers thin; all domain logic should live in `commands/*handler.js` and `queries/*handler.js` per **ADR 004**.
- Reads and writes will be separated in later tasks: DuckDB over Parquet for queries; SQLite for transactional writes, as described in **Architectire.md** and **Overview.md**.
- Use environment variables for configuration; do not hardcode paths or secrets.
- Prefer dependency-free placeholders; minimal dependencies for bootstrap only.

## Suggested Commands (for implementer)

```bash
# 1) Create project and install minimal deps
mkdir -p backend && cd backend
npm init -y
npm install express cors dotenv
npm install --save-dev nodemon prisma
npx prisma init --datasource-provider sqlite

# 2) Create directories
mkdir -p src/api/controllers src/api/middlewares src/api/routes \
         src/core/config src/core/utils \
         src/domains/tweets/commands src/domains/tweets/queries \
         src/domains/tweets/model src/domains/tweets/repository

# 3) Add .gitkeep to empty dirs
touch src/api/middlewares/.gitkeep src/core/utils/.gitkeep

# 4) Add env example
cat > .env.example << \'EOF\'
PORT=3001
# Future: write model (SQLite), read model (Parquet/DuckDB) locations
DATABASE_URL="file:./dev.db"
EOF

# 5) Add npm scripts (example)
npx npm-add-script -k "start" -v "node src/server.js"
npx npm-add-script -k "dev" -v "nodemon src/server.js"
```

## Verification Steps
- Run `npm start` in `backend/`; confirm the console logs indicate server listening on the configured port.
- `curl http://localhost:3001/health` returns `{"status":"ok"}` with HTTP 200.
- `tree backend/src` (or IDE) matches the structure above.
- `ls backend/prisma` shows `schema.prisma`.

## Follow-up Tasks (out of scope here)
- Implement SQLite repositories for the write model (tags, jobs, NLP results) — see **Architectire.md**.
- Implement DuckDB query adapters over Parquet for the read model — see **Overview.md** performance plan.
- Add request validation, error handling middleware, and structured logging.
- Introduce TypeScript, ESLint/Prettier, and CI bootstrap as needed by FEAT-003.


## Discussion