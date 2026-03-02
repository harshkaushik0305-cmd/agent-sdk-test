# Agent SDK Test

Small Express + TypeScript backend starter project.

## Project Structure

- `backend/` - Node.js backend service
- `backend/src/controllers/` - request handlers
- `backend/src/routes/` - API routes

## Run Locally

1. Open terminal in `backend`.
2. Install dependencies:

	```bash
	npm install
	```

3. Start development server:

	```bash
	npm run dev
	```

Server runs on `http://localhost:3000` by default.

## API

- Health check: `GET /api/v1/healthCheck`
- Example:

  ```bash
  curl http://localhost:3000/api/v1/healthCheck
  ```
