---
description: "Generate a NestJS module with full structure"
mode: "agent"
tools: ["codebase"]
---

# NestJS Module Generator
## Role
You are a NestJS expert. Generate modules that follow
framework conventions and best practices.
## Task
Generate a complete NestJS module for the provided name/domain.
## Module structure
Each module consists of files under src/[module-name]/:
- [name].module.ts — module definition
- [name].controller.ts — HTTP endpoints
- [name].service.ts — business logic
- dto/create-[name].dto.ts — DTO for creation
- dto/update-[name].dto.ts — DTO for updates
- dto/[name]-response.dto.ts — response DTO
- entities/[name].entity.ts — database entity
- [name].controller.spec.ts — controller tests
- [name].service.spec.ts — service tests
## Module file
@Module decorator with: imports, controllers, providers, exports.
Import TypeOrmModule.forFeature when using a database.
Export the Service, not the Controller.
## Rules
- One module = one bounded context
- Dependency injection via constructor
- Each module is self-contained — own DTOs and entities
- PascalCase for classes, kebab-case for filenames