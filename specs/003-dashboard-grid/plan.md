# Implementation Plan: Dashboard Grid

Branch: `003-dashboard-grid` | Date: April 24, 2026 | Spec: [spec.md](spec.md)  
Input: Feature specification from `/specs/003-dashboard-grid/spec.md`

## Summary

Implement a protected dashboard feature with a responsive, paginated data grid displaying 100 mocked rows across 7 columns. The dashboard page will be composed of multiple vertical sections (intro section + grid section) with independent scrolling behavior. The grid will use Angular 21 standalone components, TailwindCSS responsive styling, and client-side pagination at 10 rows per page. All data is entirely mocked and local to the feature; no API integration is needed in this phase.

## Technical Context

**Language/Version**: TypeScript 5.x, Angular 21  
**Primary Dependencies**: Angular, Angular Router, TailwindCSS, Angular Forms (reactive), Vitest  
**Storage**: N/A - entirely in-memory, cleared on page refresh  
**Testing**: Vitest (configured), Angular TestBed, Router testing utilities  
**Target Platform**: Web application, modern browsers (desktop + mobile)  
**Project Type**: Single-page frontend application, feature-based architecture  
**Performance Goals**: Fast route lazy-load, responsive grid rendering <100ms, no layout shift, WCAG 2.1 AA accessibility  
**Constraints**:

- Standalone-first Angular architecture (all new components standalone)
- TailwindCSS as primary styling system (no component CSS)
- Top-level feature routes must be lazy-loaded
- Unit tests are mandatory for all non-trivial behavior (services, guards, components with logic)
- Strict linting and static analysis must pass
- Feature-based architecture must be preserved
- No external API calls during this phase
- No application-level NgModule patterns

**Scale/Scope**: 
- 1 route (/dashboard)
- 1 lazy-loaded page component (DashboardPageComponent)
- 2 presentational components (intro section, grid component)
- 1 pagination service (client-side)
- 1 mock data service (deterministic generation)
- 4-5 key services/utilities total
- 20+ unit tests required
- ~800-1000 lines of component/service code

## Constitution Check

**GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.**

### Angular Architecture Gates

- [x] Uses Angular 21 with standalone components/directives/pipes for all new code (DashboardPageComponent, GridComponent, PaginationComponent, all services)
- [x] Does not introduce new application-level `NgModule` patterns; feature uses standalone route entry point
- [x] Uses explicit component imports and modern Angular APIs (Signals for state, reactive forms, modern Angular Router)

### Feature Architecture Gates

- [x] Organizes code by feature under `src/app/features/dashboard`
- [x] Keeps feature internals isolated from other features; reuses AuthGuard from login feature only
- [x] Limits `shared/` and `core/` usage; all dashboard-specific code lives in dashboard feature folder

### Routing Gates

- [x] Dashboard route is lazy-loaded via `loadComponent` from root routes
- [x] Route is protected with existing AuthGuard from login feature
- [x] Guards/resolvers colocated with dashboard feature

### Styling Gates

- [x] TailwindCSS is the primary styling approach for all layouts and components
- [x] Global CSS is minimal; dashboard uses only Tailwind utilities
- [x] No competing styling system introduced; no component-level CSS files

### Testing Gates

- [x] Unit tests planned for: DashboardPageComponent, GridComponent, PaginationService, MockDataService, route protection
- [x] No regressions identified; feature is new
- [x] Routing behavior tested (AuthGuard protection, route navigation)

### Quality Gates

- [x] TypeScript strict mode remains enabled
- [x] Angular template strictness remains enabled
- [x] Lint passes with zero errors (all files linted before merge)
- [x] CI continues to enforce lint and unit tests

**GATE STATUS: PASS** ✓ All gates satisfied; proceed to Phase 0.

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

All research questions resolved during specification and clarification phase. Creating `research.md` to document decisions.

### Research Topics Covered

1. **Feature routing approach**: Use `loadComponent` to load DashboardPageComponent as the lazy-loaded route entry point at `/dashboard`. No child routes needed for MVP.

2. **State management approach**: Use Angular Signals for local component state (current page, data visibility). No external state library needed; data is entirely mocked and local to feature.

3. **Data and API integration**: 
   - MockDataService generates deterministic 100-row dataset with 7 columns (local, no HTTP)
   - GridComponent receives data via `@Input()` with pagination
   - PaginationService manages client-side pagination logic (current page, page size = 10, total pages = 10)

4. **UI composition**:
   - DashboardPageComponent (page/container): Orchestrates sections, manages overall layout
   - DashboardIntroComponent: Intro section above grid (demonstrates page scroll behavior)
   - GridComponent (presentational): Displays paginated data in responsive table/grid format
   - PaginationControlsComponent (presentational): Displays page indicator, next/previous buttons

5. **Testing strategy**:
   - DashboardPageComponent: Route protection, section rendering, data flow to grid
   - GridComponent: Column display, responsive layout, row rendering, no horizontal scroll
   - PaginationService: Page calculation, next/previous, total pages, edge cases
   - MockDataService: Data generation, deterministic output, exactly 100 rows
   - Route protection: AuthGuard integration, unauthorized redirect
   - Accessibility: ARIA labels, semantic HTML, keyboard navigation

6. **Styling strategy**: 
   - Page layout: Use Tailwind flex, gap, padding utilities for vertical stacking
   - Grid layout: Use CSS Grid with `auto` column sizing to distribute width evenly, no fixed widths
   - Responsive: TailwindCSS breakpoints (sm, md, lg) for font sizing and spacing adjustments
   - Grid scrolling: Use Tailwind `overflow-y-auto`, `overflow-x-hidden` for controlled scrolling behavior
   - Fixed header: Use `sticky` positioning for grid header row

Output: `research.md`

## Phase 1: Design

### 1. Data / View Model Design

Create `data-model.md` describing:

**Domain Models**:
- `GridRow`: Single row record with 7 data fields (id, name, email, category, status, date, amount)
- `GridData`: Collection of rows with metadata (currentPage, pageSize, totalRows, totalPages)
- `PaginationState`: Current pagination position (currentPage: number, pageSize: number = 10, totalPages: number = 10)

**Mock Data Structure**:
- `MockDataService`: Generates deterministic 100 rows with consistent data structure
- Each row has 7 properties matching the 7 grid columns
- Data is generated once on service initialization, not on-demand (simple approach)

**State Shape** (using Angular Signals):
- `currentPageSignal`: Signal<number> = 1
- `pageDataSignal`: Signal<GridRow[]> (computed from all data + current page)
- `isLastPageSignal`: Signal<boolean> (computed)
- `totalPagesSignal`: Signal<number> = 10

**UI States**:
- Base state: Grid with data rendered, pagination controls visible
- Empty state: Deferred to post-MVP
- Error state: Deferred to post-MVP

Output: `data-model.md`

### 2. Contract Design

No external contracts needed. Dashboard feature is entirely self-contained:
- No backend API calls planned for this phase
- AuthGuard contract from login feature is already established
- Future API integration will be additive (no breaking changes expected)

Output: N/A (internal-only feature for MVP)

### 3. Quickstart / Validation Path

Create `quickstart.md` with:

- Setup steps: Clone, install dependencies, ensure dashboard branch is active
- Run application: `ng serve` or `npm start` command specific to this project
- Navigate to feature: Login, then navigate to `/dashboard`
- Run lint: `npm run lint` or `ng lint`
- Run unit tests: `npm run test` or `ng test` (Vitest)
- Validate lazy loading: Check DevTools Network tab for route chunk loading
- Validate UX flows:
  - Test page navigation with pagination buttons
  - Test responsive layout by resizing browser window
  - Test grid vertical scrolling on constrained height
  - Verify no horizontal scrollbar appears
  - Test keyboard accessibility (Tab through pagination controls)

Output: `quickstart.md`

## Phase 2: Implementation Strategy

### Feature Decomposition

Thin, reviewable slices for dashboard grid feature:

**T1: Feature routing and scaffolding**
- Create `src/app/features/dashboard/` directory structure
- Create `dashboard.routes.ts` with lazy-loaded `/dashboard` route
- Create `DashboardPageComponent` (standalone) as route entry point
- Integrate AuthGuard for route protection
- Verify lazy-loading in DevTools

**T2: Data and services**
- Create `MockDataService`: Generate 100 rows with 7-column structure
- Create `PaginationService`: Manage client-side pagination (10 rows/page)
- Define domain models (GridRow, GridData, PaginationState)
- Create utility functions for data slicing/filtering
- Unit tests for data generation and pagination math

**T3: Page layout and intro section**
- Create `DashboardPageComponent` layout with Tailwind (vertical sections)
- Create `DashboardIntroComponent` (intro/header section above grid)
- Wire up data flow from services to page component using Signals
- Test page rendering and section visibility

**T4: Grid component and layout**
- Create `GridComponent` (standalone) as presentational component
- Implement CSS Grid layout with 7 auto-fit columns
- Implement grid styling with TailwindCSS (responsive, no horizontal scroll)
- Implement fixed header row using sticky positioning
- Implement vertical scrolling with `overflow-y-auto`
- Component tests for rendering, column count, row display

**T5: Pagination controls**
- Create `PaginationControlsComponent` (standalone) presentational component
- Implement current page indicator ("Page X of Y")
- Implement previous/next buttons with disabled state logic
- Wire pagination events to GridComponent data updates
- Component tests for button state, page updates

**T6: Accessibility and polish**
- Add ARIA labels to grid, pagination controls, and buttons
- Ensure semantic HTML (table for grid, proper button elements)
- Add keyboard navigation (Tab through controls, Enter to click buttons)
- Add focus indicators and visual feedback
- Test with accessibility tools

**T7: Comprehensive unit tests**
- DashboardPageComponent tests: Route protection, section rendering, data binding
- GridComponent tests: Column display, responsive layout, row pagination
- PaginationService tests: Page calculation, edge cases, state transitions
- MockDataService tests: Data generation, row count, column structure
- Route tests: AuthGuard integration, lazy loading, navigation
- Accessibility tests: ARIA attributes, semantic HTML

**T8: Code quality and final review**
- Run linter and fix any violations
- Verify TypeScript strict mode compliance
- Verify Angular template strictness
- Code review against constitution gates
- Final manual testing of all UX flows

### Expected Task Grouping

1. Routing and feature scaffolding (T1)
2. Models and services (T2)
3. UI pages and components (T3, T4, T5)
4. Accessibility and polish (T6)
5. Comprehensive unit tests (T7)
6. Code quality and review (T8)

### Testing Expectations

**Required tests**:
- AuthGuard integration: Unauthenticated redirect, authenticated access
- DashboardPageComponent: Section rendering, data flow, layout structure
- GridComponent: Exact 7 columns, 10 rows per page, responsive layout, no h-scroll
- PaginationService: Page calculation, next/previous logic, boundary conditions
- MockDataService: 100 rows generated, deterministic structure, 7 columns
- Pagination controls: Button state (enabled/disabled), page updates
- Accessibility: ARIA labels present, semantic HTML, keyboard navigation

**Test coverage targets**:
- Services: 100% coverage (MockDataService, PaginationService)
- Components with logic: >80% coverage (DashboardPageComponent, GridComponent)
- Route protection: 100% coverage (AuthGuard integration)
- Total: 20+ unit tests minimum

**No feature is complete** until all required tests pass and lint is clean.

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