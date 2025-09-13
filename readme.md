# Excel-Tweets Analysis Platform

This project is a **Proof of Concept (POC)** for efficiently processing and analyzing a large dataset of tweets—approximately **25 million records**. The main goals are to enable high-performance filtering and sorting, generate semantic information, identify user intents, and assign relevant tags (codes) to each tweet.

For a full project description, see [documentation/Overview.md](./documentation/Overview.md).

## Folder Structure

This repository is organized into several top-level directories to separate concerns and maintain a clean project structure.

- **`/backend`**: Contains the Node.js backend service.
  - This application is built with Express.js and follows a Command Query Responsibility Segregation (CQRS) pattern as defined in ADR 003 and ADR 004. It is responsible for all business logic, data processing, and API endpoints.

- **`/frontend`**: Contains the React frontend application.
  - This is the user interface for the platform, built using React and the `shadcn/ui` component library, as decided in ADR 002. It allows users to upload files, view data, and manage tags.

- **`/documentation`**: Houses all project documentation.
  - **`ADR.md`**: Contains key Architectural Decision Records that guide the project's technical direction.
  - **`Overview.md`**: A high-level summary of the project's goals and scope.
  - **`FeatureAndTask.md`**: A breakdown of project features into smaller, manageable tasks.
  - **`/taskbreakdown`**: Individual markdown files detailing each specific task.

- **`.github`**: Contains GitHub-specific files, primarily for CI/CD.
  - **`/workflows`**: Defines the GitHub Actions workflows for continuous integration for both the frontend and backend applications.