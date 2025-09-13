# TASK-016: Create Frontend CI Workflow

**ID:** TASK-016
**Status:** To Do
**Parent Feature:** FEAT-003 - Project Scaffolding and CI/CD Setup

## Description
Create a Continuous Integration (CI) pipeline for the frontend project using GitHub Actions. The workflow should be triggered on every pull request to automatically run linting, tests, and a production build to catch errors early.

## Acceptance Criteria
- [ ] A workflow file is created in `.github/workflows/frontend-ci.yml`.
- [ ] The workflow is configured to trigger on pull requests targeting the `main` branch.
- [ ] The workflow includes steps to:
    - [ ] Check out the code.
    - [ ] Install dependencies (`npm install`).
    - [ ] Run the linter (`npm run lint`).
    - [ ] Run unit tests (`npm test`).
    - [ ] Run a production build (`npm run build`).
- [ ] The workflow successfully passes on the initial "Hello World" project.

## Dependencies
- TASK-013: The React project must be initialized.