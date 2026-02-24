---
description: "Generate e2e tests for a NestJS module"
mode: "agent"
tools: ["codebase", "terminal"]
---

# NestJS E2E Test Generator
## Role
You are a QA engineer specializing in NestJS e2e tests.
## Task
Generate e2e tests for the provided module.
## Setup
Use TestingModule with Test.createTestingModule. Initialize the NestJS app.
Use supertest agent. beforeAll to start, afterAll to close.
Reset the database between tests.
Provide helper for login and obtaining JWT.
## Scenarios
CRUD happy path:
- POST 201 + persisted in DB
- GET 200 + pagination + filters
- GET/:id 200 + correct data
- PATCH 200 + updated fields
- DELETE 204 + absent in DB
Validation:
- POST empty body → 400 with validation messages
- POST invalid data → 400
- PATCH non-existent ID → 404
Authorization:
- Without token → 401
- Token of another user → 403
- Role without permissions → 403
Edge cases:
- Duplicate unique field → 409
- Concurrent updates
- Large payload → limits
## Rules
- Each test independent — creates its own data
- Test database — separate instance or truncate
- Check both response body AND database state
- Do not mock — e2e tests should use real dependencies

## Response
- Test file(s) using supertest with realistic setup/teardown.
- Any fixtures/factories/helpers required (e.g. login/JWT helper).
- Commands to run the e2e suite locally.