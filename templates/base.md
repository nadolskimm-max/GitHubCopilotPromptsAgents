This file is copied to .github/copilot-instructions.md
as the base instruction set for Copilot. Technology-agnostic.

---

# Copilot Instructions

## Language
Respond in English. Use English for code and technical names.
Write code comments in English.

## Code Style
- Write clean, readable code
- Follow SOLID principles
- Prefer composition over inheritance
- Functions should do one thing
- Use descriptive names — avoid abbreviations and generic identifiers
- Use early returns instead of deep nesting
- Use guard clauses at the start of functions
- No magic numbers — use named constants

## Typing
- Use full typing — no `any` or implicit any
- Define interfaces and types for all data structures
- Use generics when code is reusable

## Error Handling
- Handle errors explicitly — do not ignore `catch`
- Use custom error classes for domain errors
- Log errors with context

## Tests
- Write tests for new code
- Follow the AAA pattern — Arrange, Act, Assert
- Use descriptive test names

## Git
- Use Conventional Commits
- One logical change per commit

## Security
- Validate input
- Do not log sensitive data
- Use parameterized SQL queries

## Documentation
- Add JSDoc/docstrings for public APIs
- Keep the README up to date
- Use comments to explain WHY, not WHAT

---
