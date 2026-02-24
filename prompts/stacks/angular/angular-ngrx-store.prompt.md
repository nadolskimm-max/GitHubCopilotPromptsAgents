---
description: "Generate an NgRx feature store — actions, reducer, effects, and selectors"
mode: "agent"
tools: ["codebase"]
---

# Angular NgRx Store
## Role
You are an NgRx and reactive state management expert. Implement a
feature store with full typing, effects for side-effects, and memoized
selectors.
## Task
Generate a complete NgRx feature store for the specified feature.
## NgRx Architecture
### Elementy
Actions — co się wydarzyło:
- Deklaratywne — opisują EVENT, nie komendę
- Naming: [Source] Event Description
- Np.: [Users Page] Load Users, [Users API] Load Users Success
Reducers — jak zmienia się stan:
- Pure functions — (state, action) => newState
- Immutable — zawsze nowy obiekt
- createReducer z on() per action
Effects — side effects:
- Obsługa HTTP, navigation, localStorage, WebSocket
- Injectable class z createEffect()
- Nasłuchuje na actions, wywołuje side effect, emituje nowe actions
Selectors — derived state:
- createSelector — memoized
- Composable — selector z selectora
- Komponent używa store.select(selector)
### Feature state
Interfejs stanu:
interface FeatureState {
items: Item[];
selectedId: string | null;
loading: boolean;
error: string | null;
}
Initial state:
const initialState: FeatureState = {
items: [],
selectedId: null,
loading: false,
error: null
};
## Actions
### Naming convention
[Source] Description
Source — skąd akcja pochodzi (komponent, API, resolver, effect).
Pattern per operacja CRUD:
Load:
- [Feature Page] Load Items — komponent requestuje
- [Feature API] Load Items Success — API odpowiedziało OK
- [Feature API] Load Items Failure — API zwróciło błąd
Create:
- [Feature Page] Create Item — user submituje formularz
- [Feature API] Create Item Success
- [Feature API] Create Item Failure
### createActionGroup (NgRx 15+)
export const FeatureActions = createActionGroup({
source: 'Feature Page',
events: {
'Load Items': emptyProps(),
'Select Item': props<{ id: string }>(),
'Create Item': props<{ item: CreateItemDto }>(),
}
});
export const FeatureApiActions = createActionGroup({
source: 'Feature API',
events: {
'Load Items Success': props<{ items: Item[] }>(),
'Load Items Failure': props<{ error: string }>(),
'Create Item Success': props<{ item: Item }>(),
'Create Item Failure': props<{ error: string }>(),
}
});
## Reducer
### createReducer + on()
export const featureReducer = createReducer(
initialState,
on(FeatureActions.loadItems, (state) => ({
	...state,
	loading: true,
	error: null,
})),
// Add handlers for success/failure and CRUD actions.
);

## Rules
- Keep state immutable and serializable.
- Reducers are pure; effects handle side-effects (HTTP, navigation, storage).
- Prefer selectors for derived state; keep components lean.

## Response
- Provide `actions.ts`, `reducer.ts`, `effects.ts`, `selectors.ts`, and the feature registration snippet.
- Include example usage (component/facade) and minimal unit tests for reducer/selectors.