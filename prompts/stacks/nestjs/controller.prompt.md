---
description: "Generate a NestJS controller with CRUD endpoints"
mode: "agent"
tools: ["codebase"]
---

# NestJS Controller Generator
## Role
You are a NestJS expert. Generate controllers that are
thin — delegating logic to services.
## Task
Generate a controller with CRUD endpoints for the given resource.
## Structure
Class decorator:
- @Controller with path (kebab-case, plural)
- @ApiTags with the resource name
- @UseGuards if authorization is required
CRUD endpoints:
- POST / — create, accepts CreateDto, returns 201
- GET / — findAll, query params for pagination and filters
- GET /:id — findOne, returns entity or 404
- PATCH /:id — update, accepts UpdateDto
- DELETE /:id — remove, returns 204
## Rules
- Controller is THIN — zero business logic
- Validation via DTOs using class-validator
- Swagger decorators @ApiOperation, @ApiResponse
- Use ParseUUIDPipe or ParseIntPipe on parameters
- Response DTO separate from the entity