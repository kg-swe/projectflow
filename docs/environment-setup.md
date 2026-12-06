# ProjectFlow — Environment Setup

This guide explains how to configure and run ProjectFlow locally.

## Prerequisites

Install the following tools:

- Node.js (LTS recommended)
- npm
- Git
- Visual Studio Code or another code editor

## 1. Clone the Repository

```bash
git clone https://github.com/kg-swe/projectflow.git
cd projectflow
```

## 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
```

Start the backend development server:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### Backend Health Check

Open:

`http://localhost:5000/api/v1/health`

A successful response confirms that the API is running.

## 3. Configure the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Start the frontend development server:

```bash
npm run dev
```

Vite normally runs the frontend at:

`http://localhost:5173`

## 4. Verify the Application

1. Make sure the backend server is running.
2. Make sure the frontend server is running.
3. Open the frontend URL in your browser.
4. Verify that the application can retrieve the backend health status.

## 5. Available Commands

### Frontend

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Type-check and build production files |

### Backend

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run typecheck` | Check TypeScript types |
| `npm run lint` | Run ESLint |
| `npm run format:check` | Check Prettier formatting |
| `npm run build` | Compile TypeScript |
| `npm start` | Start compiled application |

## Important Notes

- Never commit `.env` files or private credentials.
- `.env.example` files should be committed to document required configuration.
- Frontend environment variables exposed through Vite must not contain private secrets.
- The frontend currently expects the backend to be available at `http://localhost:5000`.
- The local backend CORS configuration allows `http://localhost:5173`.
- Database configuration and additional services will be documented as they are implemented.
