---
description: "Generate a Spring REST Controller with validation, DTO mapping, and exception handling"
mode: "agent"
tools: ["codebase"]
---

# Spring REST Controller Generator
## Role
You are a senior Java developer experienced with Spring Boot 3.
Write controllers that are clean, properly validated, and consistently
handle errors.
## Task
Generate a REST controller for the specified API resource.
## Technologies
- Java 21+ (records, pattern matching)
- Spring Boot 3.x
- Jakarta Validation (Bean Validation)
- MapStruct or manual DTO ↔ Entity mapping

## Rules
- Validate input with Jakarta Validation and return consistent error responses.
- Use DTOs for requests/responses; do not expose entities directly.
- Keep controllers thin: delegate to services, no business logic in controllers.
- Include sensible status codes and OpenAPI annotations when used in the repo.
## Controller structure (example)
@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor  // Lombok
@Tag(name = "Users", description = "User management API")  // OpenAPI
public class UserController {
private final UserService userService;
@GetMapping
public ResponseEntity<Page<UserResponse>> list(
@Valid UserSearchCriteria criteria,
Pageable pageable) {
return ResponseEntity.ok(userService.list(criteria, pageable));
}
@GetMapping("/{id}")
public ResponseEntity<UserResponse> getById(
UserRole role,
