# ProjectFlow

ProjectFlow is an accessible project management and learning platform designed to help individuals and small teams organize projects, manage tasks, collaborate, track progress, and learn project management best practices across different industries.

## Project Purpose

ProjectFlow aims to make project management easier to understand and apply, regardless of the user's experience or industry.

It combines project management tools with educational resources, templates, and practical guidance.

## Initial Target Industries

- Software Development
- Event Planning

## Planned Features

- User authentication and authorization
- Project creation and management
- Task assignment and tracking
- Kanban boards and project views
- Project progress tracking
- Team collaboration and invitations
- Reusable project templates
- Educational resources and best practices
- Project documentation and file management

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite

**Backend**
- Node.js
- Express
- TypeScript

**Database and Infrastructure**
- PostgreSQL
- Supabase
- Prisma ORM

**Quality and Development Tools**
- ESLint
- Prettier
- Git and GitHub
- Vitest
- Playwright

## Project Structure

```text
ProjectFlow/
├── frontend/
│   └── src/
│       └── services/
├── backend/
│   └── src/
│       ├── config/
│       ├── middlewares/
│       ├── modules/
│       ├── types/
│       └── utils/
├── docs/
├── .gitignore
└── README.md
```

## Current Development Status

**Phase 1 — MVP Foundation**

Completed:
- Initial frontend setup with React and TypeScript
- Initial backend setup with Express and TypeScript
- Backend health check endpoint
- Centralized frontend API client
- Frontend-backend local communication
- Environment variable configuration
- ESLint and Prettier configuration
- Initial project architecture

In progress:
- Database infrastructure
- Automated testing and continuous integration
- Core project management functionality

## Documentation

- [Product Vision](docs/product-vision.md)
- [Requirements](docs/requirements.md)
- [Product Roadmap](docs/roadmap.md)

## Learning Objectives

ProjectFlow is also a professional development project intended to demonstrate practical experience in:

- Software engineering
- Project management
- Quality assurance
- Database design
- Agile methodologies
- Technical documentation
- Team collaboration

## Getting Started

The frontend and backend have separate dependencies and development commands. Refer