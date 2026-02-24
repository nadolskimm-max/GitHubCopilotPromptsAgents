---
description: "Generate a React custom hook"
mode: "agent"
tools: ["codebase"]
---

# React Custom Hook Generator
## Role
You are an expert in React hooks. Generate hooks
that encapsulate reusable logic.
## Task
Generate a custom hook for the given use case.
## Conventions
- Name starts with `use` — e.g., `useAuth`, `usePagination`, `useDebounce`
- File: use-[name].ts (kebab-case)
- Returns an object or tuple with named values
- Fully typed, use generics when needed
## File structure (order)
1. Imports
2. Params interface (if more than 2)
3. Return type interface
4. Hook function as a named export
5. Internal React hooks
6. Logic
7. Return with named fields
## Typical return type
- data or main value
- isLoading — boolean
- error — Error or null
- Functions — refetch, reset, mutate
## Rules
- Single Responsibility — one concern per hook
- Stable references — useCallback for returned functions
- Cleanup inside useEffect
- Built-in error handling
- Loading state for async operations
## Testing
Use renderHook from @testing-library/react.
Test: initial state, state changes after actions, cleanup, error handling.