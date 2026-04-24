# Implementation Plan: User Authentication

**Branch**: `001-user-authentication` | **Date**: 2026-04-24 | **Spec**: [spec.md](spec.md)  
**Input**: Feature specification from `/specs/001-user-authentication/spec.md`

## Summary

Implement a complete user authentication system for the Angular 21 application using mock/local credentials with **in-memory session storage only** (no localStorage or sessionStorage). Users will authenticate via `/login`, gain access to protected routes at `/dashboard`, and automatically lose their session on page refresh. All authentication components and services will follow Angular 21 standalone-first architecture with lazy loading, reactive forms, and full unit test coverage.

**Technology Stack**: Angular 21 standalone, Reactive Forms, TailwindCSS, RxJS BehaviorSubject  
**Storage Strategy**: Mock/local authentication + in-memory session state only  
**Session Persistence**: None - session clears on page refresh  
**Post-Login Destination**: `/dashboard`  
**Route Guard**: CanActivate guard for protected routes  
**Error Handling**: 401 (invalid credentials) → error message; 403 (expired token) → redirect to login

---

## Technical Context

**Language/Version**: TypeScript with Angular 21  
**Primary Dependencies**: Angular 21 (routing, forms, testing), TailwindCSS, RxJS  
**Storage**: In-memory only via RxJS BehaviorSubject (no browser storage APIs - localStorage or sessionStorage)  
**Testing**: Angular TestBed, Jasmine, Karma  
**Target Platform**: Modern web browsers (Chrome, Firefox, Safari, Edge)  
**Project Type**: Single-page web application (SPA) with feature-based architecture  
**Performance Goals**: Login completion < 30 seconds; validation feedback < 500ms  
**Constraints**: Standalone-first components, strict TypeScript, lazy-loaded routes, no persistence to browser storage  
**Scale/Scope**: Authentication feature in `/src/app/features/login`; protects all feature routes

## Constitution Check

**GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.**

### Angular Architecture Gates

- [x] Uses Angular 21 with standalone components/directives/pipes for all new code
- [x] Does not introduce new application-level `NgModule` patterns without explicit justification
- [x] Uses explicit component imports and modern Angular APIs

### Feature Architecture Gates

- [x] Organizes code by feature under `src/app/features/<feature-name>`
- [x] Keeps feature internals isolated from other features
- [x] Limits `shared/` and `core/` to true cross-feature concerns

### Routing Gates

- [x] All top-level feature routes are lazy-loaded
- [x] Uses `loadComponent` or `loadChildren` appropriately
- [x] Keeps guards/resolvers/providers colocated with the owning feature where practical

### Styling Gates

- [x] TailwindCSS is the primary styling approach
- [x] Global CSS is minimal and justified
- [x] No competing styling system is introduced without explicit approval

### Testing Gates

- [x] Unit tests are planned for all non-trivial services, components, validators, pipes, and utilities
- [x] Regression tests are planned for bug fixes
- [x] Routing behavior is tested when navigation, params, guards, or resolvers affect behavior

### Quality Gates

- [x] TypeScript strict mode remains enabled
- [x] Angular template strictness remains enabled
- [x] Lint passes with zero errors
- [x] CI continues to enforce lint and unit tests

✅ **GATE PASS** — All constitution principles verified. Feature approved for Phase 0 research.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output (if applicable)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
└── app/
    ├── core/
    │   ├── config/
    │   ├── guards/
    │   ├── interceptors/
    │   ├── layout/
    │   └── services/
    ├── shared/
    │   ├── ui/
    │   ├── directives/
    │   ├── pipes/
    │   ├── utils/
    │   └── types/
    ├── features/
    │   └── [feature-name]/
    │       ├── pages/
    │       ├── components/
    │       ├── services/
    │       ├── models/
    │       ├── guards/
    │       ├── resolvers/
    │       ├── feature.routes.ts
    │       └── __tests__/
    ├── app.component.ts
    ├── app.config.ts
    └── app.routes.ts

src/styles.css
tailwind.config.[js|ts]
eslint.config.[js|mjs|cjs]
```

**Structure Decision**:  
Use the Angular feature-based structure under `src/app/features/<feature-name>`, with lazy-loaded routes and feature-local ownership of pages, services, models, and tests.

## Phase 0: Research

Document all unresolved technical decisions before implementation.

Create `research.md` covering:

1. **Feature routing approach**
   - Should this feature use `loadComponent` or `loadChildren`?
   - What route boundaries and child-route structure best reflect the domain?

2. **State management approach**
   - Are Angular Signals sufficient?
   - Is shared feature state needed?
   - Is an external library necessary, or would it violate the simplicity goal?

3. **Data and API integration**
   - What services/adapters are needed?
   - What DTO-to-domain mapping is required?
   - What error/loading states must be standardized?

4. **UI composition**
   - Which parts are page components vs presentational components?
   - What should be shared locally within the feature vs globally in `shared/`?

5. **Testing strategy**
   - Which units require direct test coverage?
   - Which route behaviors need router-oriented tests?
   - Which regressions or edge cases are mandatory?

6. **Styling strategy**
   - Which UI patterns should be implemented directly with Tailwind utilities?
   - Are any reusable Tailwind abstractions justified?

Output: `research.md`

## Phase 1: Design

### 1. Data / View Model Design

Create `data-model.md` describing:

- domain models used by the feature
- DTOs from backend APIs if applicable
- mapping rules between transport and UI/domain models
- form models and validation rules
- state shape when feature-local state exists
- loading, empty, error, and success states

Output: `data-model.md`

### 2. Contract Design

Create contracts only if the feature changes or depends on external/backend interfaces.

Examples:

- REST endpoints consumed by the feature
- request/response payload assumptions
- frontend validation expectations
- route parameter contracts
- query parameter contracts

Output: `contracts/` (only if applicable)

### 3. Quickstart / Validation Path

Create `quickstart.md` with:

- setup steps for the feature branch
- how to run the application
- how to navigate to the feature
- how to run lint
- how to run unit tests
- how to validate lazy-loaded routing behavior
- how to validate major UX flows manually

Output: `quickstart.md`

## Phase 2: Implementation Strategy

Describe the implementation in a way that is directly convertible into `/speckit.tasks`.

### Feature Decomposition

Break implementation into thin, reviewable slices such as:

- route shell and feature entry
- page composition
- presentational components
- services and adapters
- models and mapping
- forms and validation
- test coverage
- polish/accessibility/error states

### Expected Task Grouping

Tasks should usually be grouped by:

1. routing and feature scaffolding
2. models and services
3. UI pages and components
4. validation and state behavior
5. unit tests
6. lint/static-quality cleanup
7. final review against constitution gates

### Testing Expectations

The task plan must include:

- unit tests for all non-trivial services and utilities
- component tests for meaningful UI logic
- regression tests for bug fixes
- route-behavior tests where routing affects behavior
- no feature marked complete before required tests exist

## Project-Specific Planning Rules

### Angular Rules

- Prefer standalone entities for all new work
- Prefer feature-local providers unless a cross-app concern exists
- Keep page components orchestration-focused
- Keep presentation components input/output driven
- Keep business logic out of templates

### Routing Rules

- Do not eagerly import top-level feature areas
- Keep route files close to the feature
- Model the route tree around user workflows, not implementation layers

### Tailwind Rules

- Prefer utility-first styling
- Avoid unnecessary component-scoped CSS
- Centralize tokens and repeated patterns only when reuse is clear

### Architecture Rules

- Do not let `shared/` become a dumping ground
- Do not import deep internals from another feature
- Prefer explicit public boundaries between features

## Complexity Tracking

> Fill ONLY if Constitution Check has violations that must be justified.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| [e.g. eager-loaded route] | [reason] | [why lazy loading was not viable] |
| [e.g. feature cross-import] | [reason] | [why public boundary was insufficient] |
| [e.g. component-scoped CSS] | [reason] | [why Tailwind-only solution was not acceptable] |

## Plan Output Checklist

Before this plan is considered complete, verify:

- [ ] Technical context is complete or explicitly marks unknowns as `NEEDS CLARIFICATION`
- [ ] Constitution gates were checked
- [ ] Feature structure is aligned with Angular standalone + feature-based architecture
- [ ] Routing strategy is lazy-loaded by default
- [ ] Testing strategy is explicit and sufficient
- [ ] Tailwind usage is clearly defined
- [ ] Any exception is documented in Complexity Tracking