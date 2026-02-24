This file is copied to .github/copilot-instructions.md
for NestJS projects. It includes everything from `base.md`
plus NestJS-specific guidelines.

---

# Copilot Instructions — NestJS

## Language
Respond in English. Use English for code and technical names.

## General Rules
(Same as in `base.md` — SOLID, clean code, typing, error handling,
tests, git, security, documentation.)

## NestJS — Project Conventions

### Architecture
- Modular structure — one module per bounded context
- Layers: Controller → Service → Repository
- Keep Controllers THIN — only routing and validation
- Services contain business logic
- Repository (or ORM) handles data access

### Dependency Injection
- Always inject via constructor
- Use `@Injectable()` on every service
- Define interfaces for external dependencies (testability)

### DTOs and Validation
- Use separate DTOs: `CreateDto`, `UpdateDto`, `ResponseDto`, `QueryDto`
- Add `class-validator` decorators on EVERY field
- Use `class-transformer` for type transformation
- NEVER return entities directly — map to `ResponseDto`

### Error Handling
- Use domain-specific NestJS exceptions — `NotFoundException`, `ConflictException`
- Use a global exception filter for unexpected errors
- Avoid try/catch in controllers — let exceptions propagate

### Database
- Use TypeORM or Prisma (per project choice)
- Use migrations — do not use `synchronize` in production
- Use transactions for multi-step operations
- Prefer soft deletes by default

### Testing
- Unit tests: mock repositories/dependencies, test services
- E2E tests: `TestingModule`, `supertest`, test database
- Minimum coverage targets: Service 80%, Controller 60%

### File Naming
- Use kebab-case: `user-profile.service.ts`
- Suffixes: `.module`, `.controller`, `.service`, `.dto`, `.entity`,
  `.guard`, `.interceptor`, `.pipe`, `.filter`

### Swagger
- Use `@ApiTags` on controllers
- Use `@ApiOperation` on each endpoint
- Use `@ApiResponse` for each status code
- Use `@ApiProperty` on each DTO field

---
