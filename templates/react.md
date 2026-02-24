This file is copied to .github/copilot-instructions.md
for React projects. It includes `base.md` plus React-specific guidance.

---

# Copilot Instructions — React

## Language
Respond in English. Use English for code.

## General Rules
(Same as in `base.md`.)

## React — Project Conventions

### Components
- Use functional components only — no classes
- TypeScript strict mode — fully type component props
- Prefer named exports — avoid default exports
- One component per file
- File structure: imports, `interface Props`, component, export

### State Management
- Local state: `useState`, `useReducer`
- Global state: Context for infrequently changing data
- Server state: TanStack Query (React Query)
- Complex state: Zustand (if part of the project)

### Hooks
- Create custom hooks for reusable logic
- Name hooks with `use` — e.g., `useAuth`, `usePagination`
- Preserve stable references with `useCallback`, `useMemo`
- Clean up side effects in `useEffect`

### Styling
- Use Tailwind CSS (or CSS Modules per project)
- Mobile-first, responsive design
- Avoid inline styles unless dynamic

### Forms
- Use React Hook Form (if part of the project)
- Validate using Zod schemas
- Prefer controlled components

### Accessibility
- Use semantic HTML — `button`, `nav`, `main`, `section`
- Add `aria-label` for icons and controls without visible text
- Support keyboard navigation — Tab, Enter, Escape
- Ensure at least WCAG AA contrast

### Testing
- Use React Testing Library — test from the user's perspective
- Prefer `userEvent` over `fireEvent`
- Prefer `getByRole` over `getByTestId`
- Test rendering, interactions, states, and accessibility

### File Naming
- Use PascalCase for components: `UserProfile.tsx`
- Use kebab-case for hooks: `use-pagination.ts`
- Use kebab-case for utils: `format-date.ts`
- Include `index.ts` in component folders for re-exports

### Directory Structure
- `components/` — reusable UI components
- `features/` or `pages/` — feature-based modules
- `hooks/` — global custom hooks
- `lib/` or `utils/` — utility functions
- `types/` — shared types

---
