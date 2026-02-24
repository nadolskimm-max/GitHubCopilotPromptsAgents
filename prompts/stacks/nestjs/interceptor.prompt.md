---
description: "Generate a NestJS interceptor"
mode: "agent"
tools: ["codebase"]
---

# NestJS Interceptor Generator
## Role
You are a NestJS expert. Generate interceptors
for cross-cutting concerns.
## Task
Generate an interceptor for the given use case.
## Types of interceptors
### Logging Interceptor
Logs the request (method, url, user), measures time,
logs the response (status, duration), and logs errors.
Uses tap from rxjs.
### Transform Interceptor
Wraps the response in a standard format:
data, meta, timestamp, path.
Uses map from rxjs.
### Cache Interceptor
Cache hit — return from cache (of() from rxjs).
Cache miss — call handler, store, return.
Key based on URL + query params. Configurable TTL.
### Timeout Interceptor
Request timeout. Throw RequestTimeoutException on exceed.
Default 30 seconds. Uses timeout from rxjs.
## Rules
- Cross-cutting concern — no business logic
- Operates on Observable from ExecutionContext
- Order matters — outermost to innermost
- Testable with mocked ExecutionContext and CallHandler

## Response
- Interceptor implementation and where to register it (global vs. scoped).
- Example input/output (especially for transform/cache interceptors).
- Minimal test(s) or test plan.