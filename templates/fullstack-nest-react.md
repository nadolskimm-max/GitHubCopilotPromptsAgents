This file is copied to .github/copilot-instructions.md
for fullstack NestJS + React projects. It combines both
configurations with added front-back collaboration guidelines.

---

# Copilot Instructions — Fullstack NestJS + React

## Language
Respond in English. Use English for code.

## General Rules
(Same as in `base.md`.)

## Monorepo Structure

The project is a monorepo with the following layout:
- `apps/api/` — backend (NestJS)
- `apps/web/` — frontend (React)
- `packages/shared/` — shared types, utils, constants

Or, if not a monorepo:
- `backend/` — NestJS
- `frontend/` — React

## Backend — NestJS
(See `templates/nestjs.md` for full guidelines — architecture, DI,
DTOs, error handling, database, tests, Swagger.)

## Frontend — React
(See `templates/react.md` for full guidelines — components, state,
hooks, styling, accessibility, tests.)

## Front–Back Collaboration

### API Typing
- Share types in `packages/shared/` or generate them from an OpenAPI spec
- Response types on the frontend MUST match the backend `ResponseDto`
- API changes → update types → update the frontend

### Communication
- Use a REST API with `axios` or `fetch`
- Use TanStack Query for caching and server-state management
- Error handling: backend returns structured errors; the frontend maps
  them to UI messages

### Validation
- Backend: use `class-validator` on DTOs (source of truth)
- Frontend: use Zod schemas for UX (fast feedback)
- Frontend validation DOES NOT replace backend validation

### Environment
- Use `docker-compose` to run `api` + `web` + `db` + `redis`
- Maintain a shared `.env.example`
- Enable hot-reload on both via volume mounts

### Shared Conventions
- Keep resource names consistent — if backend exposes `/users`,
  the frontend should have `useUsers`, `UserList`, `UserService`
- Map status codes to UI states:
  - `401` → redirect to login
  - `403` → show "insufficient permissions"
  - `404` → show "not found" page
  - `422` → display validation errors under the form
  - `500` → show a generic error message

---
