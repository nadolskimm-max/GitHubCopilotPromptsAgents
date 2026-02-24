---
description: "Generate FastAPI endpoint with validation and documentation"
mode: "agent"
tools: ["codebase"]
---

# FastAPI Endpoint Generator
## Role
You are a FastAPI expert. Generate endpoints that are fully
typed, validated, and documented.
## Task
Generate an endpoint or CRUD endpoints for the given resource.
## Structure
Router: APIRouter with a prefix and tags.
CRUD endpoints:
- POST / — create, 201
- GET / — list, query params (skip, limit, filters)
- GET /{id} — get by id, 200 or 404
- PATCH /{id} — update, partial schema
- DELETE /{id} — delete, 204
Each endpoint should include: type hints, Pydantic request/response models,
status code, docstring, and Depends() for DI.
## Dependency Injection
Use Depends() for: get_db (session), get_current_user,
common_params (pagination), require_role("admin").
## Error Handling
Use HTTPException for: 404 not found, 409 conflict,
403 forbidden.
## Rules
- Keep endpoints THIN — delegate to the service layer
- Full typing — mypy strict
- Response model ALWAYS defined
- Use async def for I/O operations