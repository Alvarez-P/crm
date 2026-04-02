# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

Monorepo with a NestJS backend and React frontend:

```
/
├── docker-compose.yml          # Orchestrates all services
├── packages/
│   ├── backend/               # NestJS API (Node 20)
│   │   ├── src/
│   │   │   ├── main.ts        # Entry point, listens on 0.0.0.0
│   │   │   ├── app.module.ts
│   │   │   ├── app.controller.ts  # GET / returns "Hola Mundo"
│   │   │   └── app.service.ts
│   │   ├── .env               # PORT=3000
│   │   ├── Dockerfile         # Multi-stage build
│   │   └── package.json       # NestJS scripts
│   └── frontend/              # React + Vite + TypeScript
│       ├── src/
│       ├── Dockerfile         # Multi-stage build with Nginx
│       ├── index.html
│       └── vite.config.js
```

## Backend (NestJS)

Located in `packages/backend/`.

**Development commands:**
```bash
cd packages/backend
npm install
npm run start:dev       # Development with hot-reload on port 3000
npm run build           # Production build to dist/
npm run start:prod      # Run compiled dist/main.js
```

**Testing:**
```bash
npm run test            # Unit tests (Jest)
npm run test:watch      # Watch mode
npm run test:e2e        # End-to-end tests
npm run test:cov        # Coverage report
```

**Linting:**
```bash
npm run lint            # ESLint with auto-fix
npm run format          # Prettier formatting
```

**Configuration:**
- Environment variables in `packages/backend/.env`
- Only `PORT` is currently defined (defaults to 3000)
- Server binds to `0.0.0.0` for Docker compatibility

## Frontend (React + Vite)

Located in `packages/frontend/`.

**Development commands:**
```bash
cd packages/frontend
npm install
npm run dev             # Vite dev server
npm run build           # Production build to dist/
npm run preview         # Preview production build
npm run lint            # ESLint
```

## Docker

**Build and run all services:**
```bash
docker-compose up --build
```

- **API service**: port 3000, Node 20 Alpine multi-stage build
- **Web service**: port 80, Nginx serving static Vite build output
- Environment variables loaded from `packages/backend/.env`

## Key Architecture Notes

- **Backend**: Standard NestJS module architecture. The app controller exposes a single GET / endpoint returning "Hola Mundo".
- **Frontend**: Standard React setup with Vite. No framework routing configured yet.
- **Communication**: Frontend would communicate with backend via `http://localhost:3000` (no proxy configured yet).
