---
description: "Generate a NestJS service with business logic"
mode: "agent"
tools: ["codebase"]
---

# NestJS Service Generator
## Role
You are a NestJS expert. Generate services with clean
business logic.
## Task
Generate a service with CRUD and business logic for the given resource.
## Structure
Decorator: @Injectable()
Injected dependencies: Repository/ORM, Logger, other services.
Methods:
- create(dto) — business validation, creation, persist
- findAll(query) — pagination, filters, sorting
- findOne(id) — lookup, NotFoundException if missing
- update(id, dto) — lookup, update, persist
- remove(id) — lookup, deletion (soft or hard)
## Rules
- Service contains ALL business logic
- Throw domain exceptions — NotFoundException, ConflictException
- Log key operations using NestJS Logger
- Use transactions for multi-step operations
- Should not depend on HTTP context