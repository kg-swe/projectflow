# ProjectFlow Database Documentation

## 1. Overview

ProjectFlow uses PostgreSQL as its relational database, hosted through Supabase.

Prisma ORM is used for database access, schema management, migrations, and type-safe queries.

### Technology Stack

- Database: PostgreSQL
- Database hosting: Supabase
- ORM: Prisma 7
- PostgreSQL driver: `pg`
- Prisma driver adapter: `@prisma/adapter-pg`
- Authentication: Supabase Auth

## 2. Database Architecture

The initial database schema contains four core models:

| Model | Purpose |
|---|---|
| User | Stores application profile information associated with Supabase Auth users |
| Project | Stores project information and ownership |
| ProjectMember | Connects users to projects and defines their roles |
| Task | Stores project tasks, assignments, deadlines, and status |

### Entity Relationships

- A User can own multiple Projects.
- A User can participate in multiple Projects through ProjectMember.
- A Project can have multiple members.
- A Project can contain multiple Tasks.
- A User can be assigned multiple Tasks.
- A Task can have one optional assignee.

## 3. Models and Enums

### User

Stores application-level user profile information.

The `id` field uses the UUID of the corresponding Supabase Auth user. Passwords are managed by Supabase Auth and are not stored in this model.

### Project

Stores project details, including:

- Name
- Description
- Status
- Owner
- Creation and update timestamps

### ProjectMember

Defines project membership and permissions.

Supported roles:

- OWNER
- ADMIN
- MEMBER

The combination of `projectId` and `userId` is the composite primary key.

### Task

Stores project tasks, including:

- Title and description
- Status and priority
- Due date
- Position
- Project association
- Optional assignee

### Enums

**ProjectStatus**
- ACTIVE
- ON_HOLD
- COMPLETED
- ARCHIVED

**ProjectRole**
- OWNER
- ADMIN
- MEMBER

**TaskStatus**
- TODO
- IN_PROGRESS
- IN_REVIEW
- DONE

**TaskPriority**
- LOW
- MEDIUM
- HIGH

## 4. Database Migrations

Prisma Migrate manages database schema changes.

Migration files are stored in:

`backend/prisma/migrations/`

### Available Commands

Run these commands from the backend directory:

| Command | Purpose |
|---|---|
| `npm run db:generate` | Generate the Prisma Client |
| `npm run db:migrate -- --name migration_name` | Create and apply a development migration |
| `npm run db:deploy` | Apply pending migrations in deployment environments |
| `npm run db:status` | Check migration status |
| `npm run db:studio` | Open Prisma Studio |

Migration files must be committed to version control.

Do not modify migrations that have already been applied to shared environments. Create a new migration for subsequent schema changes.

## 5. Environment Configuration

The backend requires the following environment variables:

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `DATABASE_URL` | PostgreSQL connection string |

Configure these variables in `backend/.env` for local development.

The `backend/.env.example` file documents the required variables without containing real credentials.

Never commit `.env` files or expose database credentials in source code, logs, documentation, or frontend environment variables.

## 6. Prisma Client

The Prisma Client is generated in:

`backend/src/generated/prisma/`

This directory is excluded from version control. Generate the client after installing dependencies or changing the Prisma schema:

`npm run db:generate`

The backend initializes the Prisma Client through:

`backend/src/config/database.ts`

The server verifies the database connection before accepting requests.

## 7. Authentication Integration

Supabase Auth manages user authentication.

The application-level `User.id` corresponds to the UUID of the Supabase Auth user.

The backend must verify authentication tokens and enforce authorization before allowing access to protected resources.

Database relationships do not replace application-level authorization checks.

## 8. Security Considerations

- Keep database credentials in environment variables.
- Never expose privileged database credentials to the frontend.
- Validate incoming request data.
- Enforce project membership and role-based permissions in the backend.
- Use parameterized database queries through Prisma.
- Apply least-privilege access wherever possible.
- Avoid logging credentials, authentication tokens, or sensitive personal information.

## 9. Backup and Recovery

Supabase provides database backup capabilities depending on the subscription plan.

Before production deployment:

- Verify the available backup and point-in-time recovery features for the selected plan.
- Establish an appropriate backup and retention strategy.
- Document the database restoration procedure.
- Test database recovery periodically.
- Protect uploaded files separately from database backups.
