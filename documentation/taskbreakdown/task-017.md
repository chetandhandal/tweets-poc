# TASK-017: Create Backend CI Workflow

**ID:** TASK-017
**Status:** To Do
**Parent Feature:** FEAT-003 - Project Scaffolding and CI/CD Setup

## Description
Create a Continuous Integration (CI) pipeline for the backend Node.js project using GitHub Actions. The workflow should be triggered on every pull request to automatically run linting and tests to ensure code quality and correctness.

## Acceptance Criteria
- [ ] A workflow file is created in `.github/workflows/backend-ci.yml`.
- [ ] The workflow is configured to trigger on pull requests targeting the `main` branch.
- [ ] The workflow includes steps to:
    - [ ] Check out the code.
    - [ ] Install dependencies (`npm install`).
    - [ ] Run the linter (`npm run lint`).
    - [ ] Run unit tests (`npm test`).
- [ ] The workflow successfully passes on the initial scaffolded project.

## Dependencies
- TASK-015: The backend project must be scaffolded.