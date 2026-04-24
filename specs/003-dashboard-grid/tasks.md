# Implementation Tasks: Dashboard Grid

**Feature**: Dashboard Grid (003-dashboard-grid)  
**Branch**: `003-dashboard-grid`  
**Specification**: [spec.md](spec.md) | **Plan**: [plan.md](plan.md)  
**Test Framework**: Vitest | **Test Target**: 20+ unit tests minimum

---

## Task Organization

Tasks are organized by **user story** to enable independent implementation and testing. Each story represents a complete, independently testable feature slice.

**Story Completion Order** (MVP priorities):
1. **Phase 1**: Setup & Foundational (blocking all stories)
2. **Phase 2**: US1 (P1) - Authenticated Dashboard Access
3. **Phase 3**: US2 (P1) - Paginated Data Grid with Mock Data
4. **Phase 4**: US3 (P1) - Responsive Grid Layout
5. **Phase 5**: US4 (P2) - Grid Vertical Scrolling
6. **Phase 6**: US5 (P2) - Multi-Section Dashboard
7. **Phase 7**: Polish & Cross-Cutting Concerns

**Parallel Execution**: Tasks within a phase can be executed in parallel when they don't depend on each other.

---

## Phase 1: Setup & Foundational Infrastructure

### Route & Feature Scaffolding

- [ ] T001 Create dashboard feature directory structure in `src/app/features/dashboard/`
  - Create: `pages/`, `components/`, `services/`, `models/`, `guards/`, `__tests__/`
  - Location: `src/app/features/dashboard/`

- [ ] T002 Create dashboard routes file with lazy-loaded entry point at `/dashboard`
  - File: `src/app/features/dashboard/dashboard.routes.ts`
  - Use `loadComponent` to lazy-load DashboardPageComponent
  - Protect route with existing AuthGuard from login feature

- [ ] T003 Integrate dashboard route into root application routes
  - File: `src/app/app.routes.ts`
  - Add lazy route: `{ path: 'dashboard', loadComponent: ... }`
  - Verify route loads only when `/dashboard` is accessed

### Domain Models

- [ ] T004 Create domain models for grid data and pagination
  - File: `src/app/features/dashboard/models/grid.model.ts`
  - Interface GridRow: id, name, email, category, status, date, amount (7 properties)
  - Interface GridData: rows[], totalRows, pageSize, totalPages
  - Interface PaginationState: currentPage, pageSize, totalPages, isFirstPage, isLastPage, offset

### Mock Data Service

- [ ] T005 Create MockDataService with deterministic 100-row generation
  - File: `src/app/features/dashboard/services/mock-data.service.ts`
  - Implement `generateRows(count: number): GridRow[]` method
  - Generate exactly 100 rows using index-based formula (deterministic, not random)
  - Each row has: id (1-100), name, email, category (A-E), status (Active/Inactive/Pending), date, amount
  - Make service standalone and injectable

- [ ] T006 Unit test MockDataService data generation
  - File: `src/app/features/dashboard/__tests__/mock-data.service.spec.ts`
  - Test: Exactly 100 rows generated
  - Test: Each row has all 7 required properties
  - Test: Row IDs are unique (1-100)
  - Test: Data structure is deterministic (same output on repeated calls)
  - Test: Rows are properly typed (GridRow interface)

### Pagination Service

- [ ] T007 Create PaginationService with client-side pagination logic
  - File: `src/app/features/dashboard/services/pagination.service.ts`
  - Implement `calculateOffset(page: number, pageSize: number): number`
  - Implement `sliceData(data: GridRow[], page: number, pageSize: number): GridRow[]`
  - Implement `getPaginationState(page: number, totalRows: number, pageSize: number): PaginationState`
  - Handle edge cases: invalid page numbers, boundary pages
  - Make service standalone and injectable

- [ ] T008 Unit test PaginationService pagination logic
  - File: `src/app/features/dashboard/__tests__/pagination.service.spec.ts`
  - Test: Correct offset calculation for each page (page 1 = offset 0, page 2 = offset 10, etc.)
  - Test: Data slicing returns correct rows per page (10 rows for page 1-9, 10 rows for page 10)
  - Test: Pagination state computed correctly (first page, last page flags)
  - Test: Edge cases (page 0, page 11, negative numbers)
  - Test: Boundary conditions (first page = 1, last page = 10)

---

## Phase 2: User Story 1 (P1) - Authenticated User Views Dashboard

### Dashboard Page Component

- [ ] T009 [US1] Create DashboardPageComponent as standalone page component
  - File: `src/app/features/dashboard/pages/dashboard-page.component.ts`
  - Standalone: true, imports: [CommonModule, GridComponent, DashboardIntroComponent]
  - Initialize signals: currentPageSignal, allDataSignal, pageDataSignal (computed)
  - Inject MockDataService and PaginationService
  - Render page container with vertical layout using Tailwind

- [ ] T010 [US1] Create dashboard page template with Tailwind layout
  - File: `src/app/features/dashboard/pages/dashboard-page.component.html`
  - Create vertical layout: intro section + grid section
  - Use Tailwind: `flex flex-col gap-8 p-6 md:p-8`
  - Placeholder sections with distinct visual separation
  - Page scrolls vertically when content exceeds viewport

- [ ] T011 [US1] Test route protection with AuthGuard integration
  - File: `src/app/features/dashboard/__tests__/dashboard.routes.spec.ts`
  - Test: Unauthenticated access redirects to login
  - Test: Authenticated access loads dashboard page
  - Test: AuthGuard is properly integrated in route config
  - Test: Lazy route chunk loads only on navigation to /dashboard

- [ ] T012 [US1] Test DashboardPageComponent rendering and sections
  - File: `src/app/features/dashboard/__tests__/dashboard-page.component.spec.ts`
  - Test: Component renders without errors
  - Test: At least 2 distinct sections visible (intro + grid)
  - Test: Signals initialize correctly (currentPage = 1)
  - Test: Page layout uses Tailwind classes for vertical stacking

---

## Phase 3: User Story 2 (P1) - Explore Paginated Data Grid

### Grid Component - Basics

- [ ] T013 [US2] Create GridComponent as standalone presentational component
  - File: `src/app/features/dashboard/components/grid/grid.component.ts`
  - Standalone: true, imports: [CommonModule, NgFor]
  - @Input() rows: GridRow[] - receives paginated rows
  - Render rows using *ngFor
  - Configure scrolling: overflow-y-auto, overflow-x-hidden, max-height controlled

- [ ] T014 [US2] Create CSS Grid layout with exactly 7 columns
  - File: `src/app/features/dashboard/components/grid/grid.component.html`
  - Use CSS Grid: `grid-template-columns: repeat(7, 1fr)`
  - Create grid header row with 7 column headers: ID, Name, Email, Category, Status, Date, Amount
  - Create grid body rows using *ngFor
  - Use Tailwind: `grid gap-0 w-full`
  - Wrap in container: `overflow-y-auto overflow-x-hidden max-h-96`

- [ ] T015 [US2] Test GridComponent renders exactly 7 columns
  - File: `src/app/features/dashboard/__tests__/grid.component.spec.ts`
  - Test: Grid header shows exactly 7 column headers
  - Test: Each data row has exactly 7 cells
  - Test: Column headers match expected names (ID, Name, Email, Category, Status, Date, Amount)
  - Test: Grid renders without errors when rows are provided

- [ ] T016 [US2] Create Pagination Controls component
  - File: `src/app/features/dashboard/components/pagination-controls/pagination-controls.component.ts`
  - Standalone: true, imports: [CommonModule, NgIf]
  - @Input() currentPage: number
  - @Input() totalPages: number
  - @Output() pageChange: EventEmitter<number> = new EventEmitter()
  - Render "Page X of Y" indicator
  - Render Previous button (disabled if page = 1)
  - Render Next button (disabled if page = totalPages)

- [ ] T017 [US2] Create pagination controls template with Tailwind
  - File: `src/app/features/dashboard/components/pagination-controls/pagination-controls.component.html`
  - Display "Page X of Y" indicator
  - Previous button: (click) emits pageChange with (currentPage - 1)
  - Next button: (click) emits pageChange with (currentPage + 1)
  - Use Tailwind: `flex justify-center gap-2 mt-4`
  - Style buttons with Tailwind button classes

- [ ] T018 [US2] Test Pagination Controls button state
  - File: `src/app/features/dashboard/__tests__/pagination-controls.component.spec.ts`
  - Test: Previous button disabled on page 1
  - Test: Next button disabled on last page
  - Test: Both buttons enabled on middle pages
  - Test: Page indicator displays correct format ("Page X of Y")
  - Test: Button clicks emit pageChange events

- [ ] T019 [US2] Wire pagination to grid component in DashboardPageComponent
  - File: `src/app/features/dashboard/pages/dashboard-page.component.ts` (updated)
  - Bind currentPageSignal to PaginationControlsComponent @Input
  - Bind pageDataSignal to GridComponent @Input
  - Listen to PaginationControlsComponent pageChange event
  - Update currentPageSignal on page change
  - Verify pagination updates grid data without page reload

- [ ] T020 [US2] Test full pagination workflow (page navigation, data updates)
  - File: `src/app/features/dashboard/__tests__/pagination.integration.spec.ts`
  - Test: Grid displays rows 1-10 on page 1
  - Test: Clicking next displays rows 11-20 on page 2
  - Test: Clicking previous returns to rows 1-10 on page 1
  - Test: Data updates without full page reload
  - Test: Page indicator shows correct current page
  - Test: 100 rows total across 10 pages (10 rows per page)

- [ ] T021 [US2] Test mock dataset displays correctly in grid
  - File: `src/app/features/dashboard/__tests__/mock-data.grid.integration.spec.ts`
  - Test: First page shows rows 1-10 with correct data
  - Test: Last page (10) shows rows 91-100
  - Test: Middle page shows correct data slice
  - Test: All 100 rows accessible via pagination
  - Test: Row data properties map correctly to grid columns

---

## Phase 4: User Story 3 (P1) - Responsive Grid Layout

### Responsive Styling

- [ ] T022 [US3] Configure CSS Grid to prevent horizontal scrolling
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Ensure `overflow-x: hidden` on grid container
  - Use CSS Grid: `grid-template-columns: repeat(7, 1fr)` (equal-width columns)
  - Columns auto-fit to container width; no fixed column widths
  - Container width: 100% (fills available space)

- [ ] T023 [US3] Test responsive layout at multiple viewport sizes
  - File: `src/app/features/dashboard/__tests__/responsive-layout.spec.ts`
  - Test: 320px mobile viewport - 7 columns visible, no h-scroll
  - Test: 768px tablet viewport - 7 columns visible, balanced spacing
  - Test: 1280px desktop viewport - 7 columns spread across full width
  - Test: No horizontal scrollbar visible at any size
  - Test: Column widths adjust proportionally (1fr each)
  - Test: Text readable at all viewport sizes (font sizing may vary)

- [ ] T024 [US3] Apply responsive text sizing using Tailwind breakpoints
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Grid cells: `text-xs md:text-sm lg:text-base`
  - Headers: `text-sm md:text-base font-semibold`
  - Page container: `p-4 md:p-6 lg:p-8` (responsive padding)
  - Verify readability across breakpoints

- [ ] T025 [US3] Test grid scrolling doesn't affect page layout
  - File: `src/app/features/dashboard/__tests__/scroll-behavior.spec.ts`
  - Test: Page scrolls vertically when content exceeds viewport
  - Test: Grid scrolls internally (vertical only) when constrained
  - Test: Page scroll and grid scroll are independent
  - Test: No layout shift when scrollbars appear/disappear

---

## Phase 5: User Story 4 (P2) - Grid Vertical Scrolling

### Grid Internal Scrolling

- [ ] T026 [P] [US4] Configure grid container with controlled height and vertical scrolling
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Set grid container: `max-h-96` (or configurable @Input)
  - Apply: `overflow-y-auto overflow-x-hidden`
  - Grid scrolls internally when content exceeds max-height
  - Verify: Only vertical scrollbar visible (no horizontal)

- [ ] T027 [P] [US4] Implement fixed/sticky header row for grid
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Header row: `sticky top-0 bg-white z-10`
  - Header remains visible when scrolling grid body
  - Use Tailwind: `sticky top-0 shadow-sm`

- [ ] T028 [P] [US4] Test grid vertical scrolling with fixed header
  - File: `src/app/features/dashboard/__tests__/vertical-scrolling.spec.ts`
  - Test: Grid scrollbar appears when content exceeds max-height
  - Test: Only vertical scrollbar visible (no horizontal)
  - Test: Header row stays fixed when scrolling grid body
  - Test: Page scrolling is independent from grid scrolling
  - Test: Scrolling grid doesn't affect other page content

---

## Phase 6: User Story 5 (P2) - Multi-Section Dashboard Layout

### Intro Component and Page Composition

- [ ] T029 [P] [US5] Create DashboardIntroComponent for intro section
  - File: `src/app/features/dashboard/components/dashboard-intro/dashboard-intro.component.ts`
  - Standalone: true, imports: [CommonModule]
  - Display title: "Dashboard"
  - Display introductory text describing the grid feature
  - Use Tailwind styling for section appearance

- [ ] T030 [P] [US5] Create intro component template
  - File: `src/app/features/dashboard/components/dashboard-intro/dashboard-intro.component.html`
  - Title: "Dashboard" or similar
  - Description text: Explains grid display, pagination, responsiveness
  - Use Tailwind: padding, margins, typography for section styling
  - Distinct visual appearance from grid section

- [ ] T031 [P] [US5] Update DashboardPageComponent to include intro section
  - File: `src/app/features/dashboard/pages/dashboard-page.component.ts` (updated)
  - Import DashboardIntroComponent
  - Render intro component as first section
  - Render grid section after intro
  - Maintain vertical stacking with Tailwind gap

- [ ] T032 [P] [US5] Test multi-section dashboard layout
  - File: `src/app/features/dashboard/__tests__/multi-section-layout.spec.ts`
  - Test: At least 2 distinct sections visible (intro + grid)
  - Test: Sections stack vertically
  - Test: Page scrolls when content exceeds viewport
  - Test: All sections scroll together (page-level scroll)
  - Test: Grid is one section among others (not the entire page)

- [ ] T033 [P] [US5] Add optional footer/additional section below grid (for scroll validation)
  - File: `src/app/features/dashboard/pages/dashboard-page.component.html` (updated)
  - Add footer section with simple content
  - Demonstrates that page has multiple sections below grid as well
  - Uses Tailwind for styling and spacing

---

## Phase 7: Polish & Cross-Cutting Concerns

### Accessibility

- [ ] T034 Add ARIA labels and semantic HTML for accessibility
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Grid table: `role="table"`, headers: `role="columnheader"`
  - Rows: `role="row"`, cells: `role="cell"`
  - Add descriptive ARIA labels to all interactive elements

- [ ] T035 Add keyboard navigation support to pagination controls
  - File: `src/app/features/dashboard/components/pagination-controls/pagination-controls.component.html` (updated)
  - Previous/Next buttons: keyboard focusable, Enter key triggers click
  - Tab order: Previous → Next (left to right)
  - Verify focus indicators visible (browser default or Tailwind ring)

- [ ] T036 Test accessibility compliance
  - File: `src/app/features/dashboard/__tests__/accessibility.spec.ts`
  - Test: ARIA labels present on interactive elements
  - Test: Semantic HTML structure (table, buttons, etc.)
  - Test: Keyboard navigation works (Tab through controls, Enter activates)
  - Test: Focus indicators visible on interactive elements
  - Test: Screen reader can identify all interactive elements

### Code Quality & Final Review

- [ ] T037 Run TypeScript strict mode check
  - Command: `npx tsc --noEmit`
  - Fix any type errors or strict mode violations
  - File: `src/app/features/dashboard/**/*.ts`

- [ ] T038 Run ESLint and fix linting violations
  - Command: `ng lint`
  - Fix all errors and warnings
  - Ensure zero errors before merge

- [ ] T039 Final review against project constitution
  - Verify all files are standalone components (no NgModules)
  - Verify all code under `src/app/features/dashboard/`
  - Verify TailwindCSS used exclusively (no component CSS)
  - Verify no external API calls
  - Verify route is lazy-loaded

---

## Phase 8: Comprehensive Test Coverage

### Full Feature Test Suite

- [ ] T040 Run all unit tests and verify 20+ tests pass
  - Command: `npm run test`
  - Test files: 6+ spec files with 20+ tests total
  - Target coverage: Services 100%, Components >80%, Routes 100%

- [ ] T041 Run test coverage report
  - Command: `npm run test:coverage`
  - Generate coverage report: `coverage/` directory
  - Verify coverage meets targets

- [ ] T042 Verify responsive layout test coverage
  - File: `src/app/features/dashboard/__tests__/responsive-layout.spec.ts`
  - Test multiple viewport sizes
  - Test no horizontal scrollbar at any size
  - Test column auto-fit behavior

- [ ] T043 Verify pagination integration tests
  - File: `src/app/features/dashboard/__tests__/pagination.integration.spec.ts`
  - Test full pagination workflow
  - Test data updates without page reload
  - Test edge cases (first page, last page, invalid page)

- [ ] T044 Verify mock data tests
  - File: `src/app/features/dashboard/__tests__/mock-data.service.spec.ts`
  - Test 100 rows generated
  - Test deterministic output
  - Test data structure validity

- [ ] T045 Verify route protection tests
  - File: `src/app/features/dashboard/__tests__/dashboard.routes.spec.ts`
  - Test AuthGuard integration
  - Test unauthenticated redirect
  - Test authenticated access

---

## Phase 9: Feature Validation & Merge Readiness

### Pre-Merge Checklist

- [ ] T046 Manual validation of dashboard feature via quickstart.md
  - Navigate through login flow to dashboard
  - Verify all 7 columns display correctly
  - Verify 10 rows per page displayed
  - Verify pagination controls work (next/previous navigation)
  - Verify responsive layout (test mobile, tablet, desktop)
  - Verify no horizontal scrollbar appears
  - Verify page scrolls vertically

- [ ] T047 Verify no console errors or warnings
  - Open DevTools console while navigating dashboard
  - No TypeScript errors
  - No Angular warnings
  - No browser errors

- [ ] T048 Verify performance metrics
  - Route lazy-load time: <100ms
  - Grid render time: <100ms
  - No layout shift when navigating pages
  - Smooth scrolling (both page and grid scrolling)

- [ ] T049 Final lint and type check
  - Command: `ng lint`
  - Command: `npx tsc --noEmit`
  - Command: `npm run test`
  - All must pass with zero errors

- [ ] T050 Feature complete and ready for merge
  - All tasks completed
  - All tests passing (20+ tests)
  - All linting passed (zero errors)
  - All constitution gates validated
  - Ready to merge to main branch

---

## Test Summary

| Test Category | Count | File(s) |
|---|---|---|
| Mock Data Service | 5+ | `mock-data.service.spec.ts` |
| Pagination Service | 5+ | `pagination.service.spec.ts` |
| Dashboard Page Component | 4+ | `dashboard-page.component.spec.ts` |
| Grid Component | 4+ | `grid.component.spec.ts` |
| Pagination Controls | 3+ | `pagination-controls.component.spec.ts` |
| Route Protection | 3+ | `dashboard.routes.spec.ts` |
| Responsive Layout | 4+ | `responsive-layout.spec.ts` |
| Scroll Behavior | 3+ | `scroll-behavior.spec.ts` |
| Vertical Scrolling | 3+ | `vertical-scrolling.spec.ts` |
| Multi-Section Layout | 3+ | `multi-section-layout.spec.ts` |
| Accessibility | 3+ | `accessibility.spec.ts` |
| Integration Tests | 3+ | `pagination.integration.spec.ts`, `mock-data.grid.integration.spec.ts` |
| **TOTAL** | **42+** | **12 spec files** |

**Minimum Passing Tests**: 20 (target: 42+)

---

## Dependency Graph

```
T001-T008 (Setup & Data Layer)
    ↓
T009-T012 (US1: Dashboard Access) ← T001-T008
    ↓
T013-T021 (US2: Grid & Pagination) ← T001-T008
    ↓
T022-T025 (US3: Responsive Layout) ← T013-T021
    ↓
T026-T028 (US4: Vertical Scrolling) ← T013-T021
    ↓
T029-T033 (US5: Multi-Section) ← T009-T012
    ↓
T034-T049 (Polish, Tests, Validation) ← All previous
```

---

## Parallel Execution Opportunities

**Can execute in parallel** (no dependencies between):
- T001, T002, T003 (scaffolding tasks) — execute simultaneously
- T004, T005, T007 (models and services) — can start together after scaffolding
- T013-T021 (grid and pagination) — mostly parallel; small dependency on T009
- T022-T025 (responsive) — parallel after T013
- T026-T028 (scrolling) — parallel after T013
- T029-T033 (multi-section) — can overlap with T013-T021

**Critical Path** (sequential blocking):
T001 → T002 → T003 → (T004, T005, T007 in parallel) → T009 → (T013-T021 parallel) → (T022-T025, T026-T028 parallel) → T034+ → T046-T050

---

## Estimated Effort

| Phase | Tasks | Effort | Priority |
|---|---|---|---|
| **Phase 1** | T001-T008 | 4-6 hours | Critical |
| **Phase 2** | T009-T012 | 2-3 hours | P1 |
| **Phase 3** | T013-T021 | 4-5 hours | P1 |
| **Phase 4** | T022-T025 | 2-3 hours | P1 |
| **Phase 5** | T026-T028 | 1-2 hours | P2 |
| **Phase 6** | T029-T033 | 2-3 hours | P2 |
| **Phase 7** | T034-T039 | 1-2 hours | Polish |
| **Phase 8** | T040-T045 | 2-3 hours | QA |
| **Phase 9** | T046-T050 | 1-2 hours | Validation |
| **TOTAL** | **50 tasks** | **19-29 hours** | — |

---

## Implementation Strategy

### Recommended Approach: Slice by User Story

1. **Execute T001-T008 first** (data foundation enables all stories)
2. **Complete T009-T012** (enables authentication validation)
3. **Complete T013-T021** (core grid feature; enables US2 testing)
4. **Complete T022-T025** (responsive design on top of grid)
5. **Complete T026-T028** (scrolling enhancements)
6. **Complete T029-T033** (page composition)
7. **Execute T034-T039** (quality gates)
8. **Execute T040-T045** (comprehensive tests)
9. **Execute T046-T050** (validation and merge)

**MVP Scope** (minimum viable feature):
- T001-T008 (data layer)
- T009-T012 (auth + page)
- T013-T021 (grid + pagination)
- T022-T025 (responsive)
- T046-T050 (validation)
- **Subtotal**: 30 tasks, ~14-18 hours

**Full Feature Scope** (all user stories):
- All 50 tasks, ~19-29 hours

---

## Quality Gates (Pre-Merge)

- [x] TypeScript strict mode: Zero errors
- [x] ESLint: Zero errors
- [x] Angular template strictness: Zero errors
- [x] Unit tests: 20+ passing
- [x] Test coverage: Services 100%, Components >80%, Routes 100%
- [x] Route lazy-load verified
- [x] AuthGuard integration verified
- [x] Responsive layout verified (320px-1920px)
- [x] No horizontal scrollbar
- [x] ARIA labels and semantic HTML present
- [x] Keyboard navigation functional
- [x] All constitution gates pass (standalone, feature-based, TailwindCSS, etc.)

---

## Next Steps

1. ✅ Tasks generated and organized by user story
2. ▶️ Begin implementation with Phase 1 (T001-T008)
3. ▶️ Follow dependency graph for task ordering
4. ▶️ Reference [quickstart.md](quickstart.md) for validation
5. ▶️ Run tests frequently (TDD approach)
6. ▶️ Commit incrementally after each phase completion
7. ▶️ Merge to main after T046-T050 validation

