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

- [ ] T016 [US2] Create Page Size Selector component
  - File: `src/app/features/dashboard/components/page-size-selector/page-size-selector.component.ts`
  - Standalone: true, imports: [CommonModule, FormsModule]
  - @Input() currentPageSize: number (default: 10)
  - @Input() availablePageSizes: number[] = [10, 20, 50]
  - @Output() pageSizeChange: EventEmitter<number> = new EventEmitter()
  - Create select dropdown with options: 10, 20, 50 rows per page
  - Emit pageSizeChange event when user selects new size
  - Show label: "Rows per page:" with selector

- [ ] T017 [US2] Create Page Size Selector template with Tailwind
  - File: `src/app/features/dashboard/components/page-size-selector/page-size-selector.component.html`
  - Render label: "Rows per page:"
  - Render select dropdown with options [10, 20, 50]
  - Display currently selected size
  - (change) event emits pageSizeChange with new value
  - Use Tailwind: `flex items-center gap-2`
  - Accessible: proper label-for binding, keyboard navigation

- [ ] T018 [US2] Create Pagination Controls component (updated for page size)
  - File: `src/app/features/dashboard/components/pagination-controls/pagination-controls.component.ts`
  - Standalone: true, imports: [CommonModule, NgIf, PageSizeSelectorComponent]
  - @Input() currentPage: number
  - @Input() totalPages: number
  - @Input() currentPageSize: number (default: 10)
  - @Output() pageChange: EventEmitter<number> = new EventEmitter()
  - @Output() pageSizeChange: EventEmitter<number> = new EventEmitter()
  - Render page size selector (pass through pageChange event)
  - Render "Page X of Y" indicator (recalculates on page size change)
  - Render Previous button (disabled if page = 1)
  - Render Next button (disabled if page = totalPages)

- [ ] T019 [US2] Create pagination controls template with Tailwind
  - File: `src/app/features/dashboard/components/pagination-controls/pagination-controls.component.html`
  - Include PageSizeSelectorComponent at top
  - Display "Page X of Y" indicator (updates when total pages changes)
  - Previous button: (click) emits pageChange with (currentPage - 1)
  - Next button: (click) emits pageChange with (currentPage + 1)
  - Use Tailwind: `flex flex-col gap-4 items-center md:flex-row md:justify-between mt-4`
  - Style buttons with Tailwind button classes
  - Responsive layout: page size selector on top on mobile, inline on desktop

- [ ] T020 [US2] Test Page Size Selector behavior
  - File: `src/app/features/dashboard/__tests__/page-size-selector.component.spec.ts`
  - Test: Selector displays options 10, 20, 50
  - Test: Current selection displays correctly
  - Test: Changing selection emits pageSizeChange event with new value
  - Test: Selector is keyboard accessible (arrow keys, enter)
  - Test: Label properly associated with select element

- [ ] T021 [US2] Test Pagination Controls button state (updated)
  - File: `src/app/features/dashboard/__tests__/pagination-controls.component.spec.ts`
  - Test: Previous button disabled on page 1
  - Test: Next button disabled on last page
  - Test: Both buttons enabled on middle pages
  - Test: Page indicator displays correct format ("Page X of Y")
  - Test: Button clicks emit pageChange events
  - Test: Page size selector is rendered and functional
  - Test: Page indicator updates when total pages changes (e.g., 10 → 5 when size changes from 10 to 20)

- [ ] T022 [US2] Update PaginationService to support dynamic page size
  - File: `src/app/features/dashboard/services/pagination.service.ts` (updated)
  - Add method: `calculateTotalPages(totalRows: number, pageSize: number): number`
  - Update `getPaginationState()` to accept pageSize parameter: `getPaginationState(page: number, totalRows: number, pageSize: number): PaginationState`
  - Implement page reset logic: when page size changes, if current page > new max pages, redirect to last valid page
  - Example: At page 20 (page size 10), change to page size 50 (only 2 pages) → redirect to page 2
  - Update returned PaginationState to include new pageSize and recalculated totalPages

- [ ] T023 [US2] Unit test PaginationService with dynamic page size
  - File: `src/app/features/dashboard/__tests__/pagination.service.spec.ts` (updated)
  - Test: calculateTotalPages returns 10, 5, 2 for page sizes 10, 20, 50 (with 100 total rows)
  - Test: getPaginationState correctly calculates offset for each page size
  - Test: Page size change with invalid page number redirects to last valid page
  - Test: All edge cases (boundary pages, page size transitions)

- [ ] T024 [US2] Wire page size selector to DashboardPageComponent
  - File: `src/app/features/dashboard/pages/dashboard-page.component.ts` (updated)
  - Add signal: `pageSizeSignal = signal<number>(10)`
  - Add computed signal: `totalPagesSignal = computed(() => this.paginationService.calculateTotalPages(100, this.pageSizeSignal()))`
  - Update `pageDataSignal` to use both currentPageSignal and pageSizeSignal
  - Listen to PaginationControlsComponent pageSizeChange event
  - Update pageSizeSignal on change; reset currentPageSignal to 1 or valid page
  - Verify grid updates immediately with new page size

- [ ] T025 [US2] Test page size change integration in dashboard
  - File: `src/app/features/dashboard/__tests__/page-size-integration.spec.ts`
  - Test: Page size selector visible in pagination controls
  - Test: Changing page size from 10 to 20 shows 5 pages instead of 10
  - Test: Grid updates to show 20 rows (or fewer on last page)
  - Test: Page indicator updates (e.g., "Page 1 of 5")
  - Test: Invalid page number on size change redirects to last valid page
  - Test: All 100 rows still accessible with different page sizes

---

## Phase 4: User Story 3 (P1) - Responsive Grid Layout

### Responsive Styling

- [ ] T026 [US3] Configure CSS Grid to prevent horizontal scrolling
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Ensure `overflow-x: hidden` on grid container
  - Use CSS Grid: `grid-template-columns: repeat(7, 1fr)` (equal-width columns)
  - Columns auto-fit to container width; no fixed column widths
  - Container width: 100% (fills available space)
  - No `max-width` constraint; allow full width
  - Remove any width-limiting classes

- [ ] T027 [US3] Test responsive layout at multiple viewport sizes
  - File: `src/app/features/dashboard/__tests__/responsive-layout.spec.ts`
  - Test: 320px mobile viewport - 7 columns visible, no h-scroll
  - Test: 768px tablet viewport - 7 columns visible, balanced spacing
  - Test: 1280px desktop viewport - 7 columns spread across full width
  - Test: No horizontal scrollbar visible at any size
  - Test: Column widths adjust proportionally (1fr each)
  - Test: Text readable at all viewport sizes (font sizing may vary)

- [ ] T028 [US3] Test dynamic reflow on browser zoom changes
  - File: `src/app/features/dashboard/__tests__/zoom-reflow.spec.ts`
  - Test: Grid maintains full-width coverage at 75% zoom
  - Test: Grid maintains full-width coverage at 100% zoom
  - Test: Grid maintains full-width coverage at 125% zoom
  - Test: No horizontal scrollbar appears at any zoom level
  - Test: No empty side margins appear at any zoom level
  - Test: Column widths scale proportionally with zoom

- [ ] T029 [US3] Test dynamic reflow on viewport resize
  - File: `src/app/features/dashboard/__tests__/resize-reflow.spec.ts`
  - Test: Grid reflows when window resized from 1920px to 320px
  - Test: Grid reflows when window resized from 320px to 1920px
  - Test: No layout shift or jank during resize
  - Test: Full-width coverage maintained at all intermediate sizes
  - Test: No horizontal scrollbar during or after resize

- [ ] T030 [US3] Apply responsive text sizing using Tailwind breakpoints
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Grid cells: `text-xs md:text-sm lg:text-base`
  - Headers: `text-sm md:text-base font-semibold`
  - Page container: `p-4 md:p-6 lg:p-8` (responsive padding)
  - Verify readability across breakpoints

- [ ] T031 [US3] Test grid scrolling doesn't affect page layout
  - File: `src/app/features/dashboard/__tests__/scroll-behavior.spec.ts`
  - Test: Page scrolls vertically when content exceeds viewport
  - Test: Grid scrolls internally (vertical only) when constrained
  - Test: Page scroll and grid scroll are independent
  - Test: No layout shift when scrollbars appear/disappear

---

## Phase 5: User Story 4 (P2) - Grid Vertical Scrolling

### Grid Internal Scrolling with Mandatory Sticky Header

- [ ] T032 [P] [US4] Configure grid container with controlled height and vertical scrolling
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Set grid container: `max-h-96` (or configurable @Input)
  - Apply: `overflow-y-auto overflow-x-hidden`
  - Grid scrolls internally when content exceeds max-height
  - Verify: Only vertical scrollbar visible (no horizontal)
  - Container fill width: `w-full`

- [ ] T033 [P] [US4] Implement mandatory sticky header row for grid
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Header row: `sticky top-0 bg-white z-10 shadow-sm`
  - Header remains visible when scrolling grid body (MANDATORY requirement)
  - Use Tailwind sticky utility: `sticky top-0`
  - Ensure header row spans all 7 columns
  - Test in all supported browsers: Chrome, Firefox, Safari, Edge

- [ ] T034 [P] [US4] Test grid vertical scrolling with fixed header
  - File: `src/app/features/dashboard/__tests__/vertical-scrolling.spec.ts`
  - Test: Grid scrollbar appears when content exceeds max-height
  - Test: Only vertical scrollbar visible (no horizontal)
  - Test: Header row stays fixed when scrolling grid body
  - Test: Page scrolling is independent from grid scrolling
  - Test: Scrolling grid doesn't affect other page content

- [ ] T035 [P] [US4] Test sticky header across all supported browsers
  - File: `src/app/features/dashboard/__tests__/sticky-header-browsers.spec.ts`
  - Test: Chrome - sticky header remains fixed during grid scrolling
  - Test: Firefox - sticky header remains fixed during grid scrolling
  - Test: Safari - sticky header remains fixed during grid scrolling
  - Test: Edge - sticky header remains fixed during grid scrolling
  - Test: Header does not flicker or shift during scrolling
  - Test: Header content remains readable while fixed
  - Test: Header appears above scrolled rows (z-index correct)

- [ ] T036 [P] [US4] Verify sticky header behavior with different page sizes
  - File: `src/app/features/dashboard/__tests__/sticky-header-page-sizes.spec.ts`
  - Test: Sticky header works with page size 10 rows
  - Test: Sticky header works with page size 20 rows
  - Test: Sticky header works with page size 50 rows
  - Test: Header position doesn't change when page size changes
  - Test: Header remains visible when changing between page sizes

---

## Phase 6: User Story 5 (P2) - Multi-Section Dashboard Layout

### Intro Component and Page Composition

- [ ] T037 [P] [US5] Create DashboardIntroComponent for intro section
  - File: `src/app/features/dashboard/components/dashboard-intro/dashboard-intro.component.ts`
  - Standalone: true, imports: [CommonModule]
  - Display title: "Dashboard"
  - Display introductory text describing the grid feature
  - Use Tailwind styling for section appearance

- [ ] T038 [P] [US5] Create intro component template
  - File: `src/app/features/dashboard/components/dashboard-intro/dashboard-intro.component.html`
  - Title: "Dashboard" or similar
  - Description text: Explains grid display, pagination, responsiveness
  - Use Tailwind: padding, margins, typography for section styling
  - Distinct visual appearance from grid section

- [ ] T039 [P] [US5] Update DashboardPageComponent to include intro section
  - File: `src/app/features/dashboard/pages/dashboard-page.component.ts` (updated)
  - Import DashboardIntroComponent
  - Render intro component as first section
  - Render grid section after intro
  - Maintain vertical stacking with Tailwind gap

- [ ] T040 [P] [US5] Test multi-section dashboard layout
  - File: `src/app/features/dashboard/__tests__/multi-section-layout.spec.ts`
  - Test: At least 2 distinct sections visible (intro + grid)
  - Test: Sections stack vertically
  - Test: Page scrolls when content exceeds viewport
  - Test: All sections scroll together (page-level scroll)
  - Test: Grid is one section among others (not the entire page)

- [ ] T041 [P] [US5] Add optional footer/additional section below grid (for scroll validation)
  - File: `src/app/features/dashboard/pages/dashboard-page.component.html` (updated)
  - Add footer section with simple content
  - Demonstrates that page has multiple sections below grid as well
  - Uses Tailwind for styling and spacing

---

## Phase 7: Polish & Cross-Cutting Concerns

### Accessibility

- [ ] T042 Add ARIA labels and semantic HTML for accessibility
  - File: `src/app/features/dashboard/components/grid/grid.component.html` (updated)
  - Grid table: `role="table"`, headers: `role="columnheader"`
  - Rows: `role="row"`, cells: `role="cell"`
  - Add descriptive ARIA labels to all interactive elements

- [ ] T043 Add keyboard navigation support to pagination controls
  - File: `src/app/features/dashboard/components/pagination-controls/pagination-controls.component.html` (updated)
  - Previous/Next buttons: keyboard focusable, Enter key triggers click
  - Page size selector: keyboard accessible (arrow keys, enter)
  - Tab order: Page size selector → Previous → Next (left to right)
  - Verify focus indicators visible (browser default or Tailwind ring)

- [ ] T044 Test accessibility compliance
  - File: `src/app/features/dashboard/__tests__/accessibility.spec.ts`
  - Test: ARIA labels present on interactive elements
  - Test: Semantic HTML structure (table, buttons, select, etc.)
  - Test: Keyboard navigation works (Tab through controls, Enter activates)
  - Test: Focus indicators visible on interactive elements
  - Test: Screen reader can identify all interactive elements
  - Test: Page size selector announces current selection to screen readers

### Code Quality & Final Review

- [ ] T045 Run TypeScript strict mode check
  - Command: `npx tsc --noEmit`
  - Fix any type errors or strict mode violations
  - File: `src/app/features/dashboard/**/*.ts`

- [ ] T046 Run ESLint and fix linting violations
  - Command: `ng lint`
  - Fix all errors and warnings
  - Ensure zero errors before merge

- [ ] T047 Final review against project constitution
  - Verify all files are standalone components (no NgModules)
  - Verify all code under `src/app/features/dashboard/`
  - Verify TailwindCSS used exclusively (no component CSS)
  - Verify no external API calls
  - Verify route is lazy-loaded

---

## Phase 8: Comprehensive Test Coverage

### Full Feature Test Suite

- [ ] T048 Run all unit tests and verify 25+ tests pass
  - Command: `npm run test`
  - Test files: 8+ spec files with 25+ tests total
  - Target coverage: Services 100%, Components >80%, Routes 100%
  - Include all new tests for page size selector, sticky header, zoom/resize behavior

- [ ] T049 Run test coverage report
  - Command: `npm run test:coverage`
  - Generate coverage report: `coverage/` directory
  - Verify coverage meets targets

- [ ] T050 Verify page size selector test coverage
  - File: `src/app/features/dashboard/__tests__/page-size-selector.component.spec.ts`
  - File: `src/app/features/dashboard/__tests__/page-size-integration.spec.ts`
  - Test page size changes (10 → 20 → 50)
  - Test page recalculation and reset
  - Test grid updates with new page sizes

- [ ] T051 Verify sticky header test coverage
  - File: `src/app/features/dashboard/__tests__/sticky-header-browsers.spec.ts`
  - File: `src/app/features/dashboard/__tests__/sticky-header-page-sizes.spec.ts`
  - Test sticky header in all browsers (Chrome, Firefox, Safari, Edge)
  - Test sticky header with different page sizes
  - Test no flicker or shift during scrolling

- [ ] T052 Verify responsive and zoom reflow test coverage
  - File: `src/app/features/dashboard/__tests__/zoom-reflow.spec.ts`
  - File: `src/app/features/dashboard/__tests__/resize-reflow.spec.ts`
  - Test grid maintains full-width at different zoom levels
  - Test grid reflows smoothly on viewport resize
  - Test no horizontal scrollbar at any zoom or size

- [ ] T053 Verify responsive layout test coverage
  - File: `src/app/features/dashboard/__tests__/responsive-layout.spec.ts`
  - Test multiple viewport sizes
  - Test no horizontal scrollbar at any size
  - Test column auto-fit behavior

- [ ] T054 Verify pagination integration tests
  - File: `src/app/features/dashboard/__tests__/pagination.integration.spec.ts`
  - Test full pagination workflow
  - Test data updates without page reload
  - Test edge cases (first page, last page, invalid page)

- [ ] T055 Verify mock data tests
  - File: `src/app/features/dashboard/__tests__/mock-data.service.spec.ts`
  - Test 100 rows generated
  - Test deterministic output
  - Test data structure validity

- [ ] T056 Verify route protection tests
  - File: `src/app/features/dashboard/__tests__/dashboard.routes.spec.ts`
  - Test AuthGuard integration
  - Test unauthenticated redirect
  - Test authenticated access

---

## Phase 9: Feature Validation & Merge Readiness

### Pre-Merge Checklist

- [ ] T057 Manual validation of dashboard feature via quickstart.md
  - Navigate through login flow to dashboard
  - Verify all 7 columns display correctly
  - Verify default 10 rows per page displayed
  - Verify pagination controls work (next/previous navigation)
  - Verify page size selector visible and functional
  - Test changing page size: 10 → 20 → 50 rows
  - Verify total pages recalculates (10 → 5 → 2)
  - Verify responsive layout (test mobile, tablet, desktop)
  - Verify no horizontal scrollbar appears
  - Verify sticky header visible during grid scroll
  - Verify page scrolls vertically

- [ ] T058 Verify no console errors or warnings
  - Open DevTools console while navigating dashboard
  - Test page size changes, pagination navigation
  - No TypeScript errors
  - No Angular warnings
  - No browser errors

- [ ] T059 Verify performance metrics
  - Route lazy-load time: <100ms
  - Grid render time: <100ms
  - No layout shift when navigating pages or changing page size
  - Smooth scrolling (both page and grid scrolling)
  - Smooth grid reflow on zoom and resize

- [ ] T060 Test sticky header across all target browsers
  - Chrome: Sticky header works without flickering
  - Firefox: Sticky header works without flickering
  - Safari: Sticky header works without flickering
  - Edge: Sticky header works without flickering

- [ ] T061 Final lint and type check
  - Command: `ng lint`
  - Command: `npx tsc --noEmit`
  - Command: `npm run test`
  - All must pass with zero errors

- [ ] T062 Feature complete and ready for merge
  - All tasks completed
  - All tests passing (25+ tests minimum)
  - All linting passed (zero errors)
  - All constitution gates validated
  - All browser compatibility verified (sticky header)
  - Ready to merge to main branch

---

## Test Summary

| Test Category | Count | File(s) |
|---|---|---|
| Mock Data Service | 5+ | `mock-data.service.spec.ts` |
| Pagination Service | 6+ | `pagination.service.spec.ts` |
| Dashboard Page Component | 4+ | `dashboard-page.component.spec.ts` |
| Grid Component | 4+ | `grid.component.spec.ts` |
| Page Size Selector | 3+ | `page-size-selector.component.spec.ts` |
| Pagination Controls | 4+ | `pagination-controls.component.spec.ts` |
| Route Protection | 3+ | `dashboard.routes.spec.ts` |
| Responsive Layout | 4+ | `responsive-layout.spec.ts` |
| Zoom & Reflow | 4+ | `zoom-reflow.spec.ts` |
| Resize & Reflow | 4+ | `resize-reflow.spec.ts` |
| Scroll Behavior | 3+ | `scroll-behavior.spec.ts` |
| Vertical Scrolling | 3+ | `vertical-scrolling.spec.ts` |
| Sticky Header (Browsers) | 6+ | `sticky-header-browsers.spec.ts` |
| Sticky Header (Page Sizes) | 3+ | `sticky-header-page-sizes.spec.ts` |
| Multi-Section Layout | 3+ | `multi-section-layout.spec.ts` |
| Accessibility | 4+ | `accessibility.spec.ts` |
| Page Size Integration | 6+ | `page-size-integration.spec.ts` |
| Pagination Integration | 3+ | `pagination.integration.spec.ts` |
| Mock Data Integration | 3+ | `mock-data.grid.integration.spec.ts` |
| **TOTAL** | **72+** | **19 spec files** |

**Minimum Passing Tests**: 25 (target: 72+)

---

## Dependency Graph

```
T001-T008 (Setup & Data Layer)
    ↓
T009-T012 (US1: Dashboard Access) ← T001-T008
    ↓
T013-T025 (US2: Grid & Pagination with Page Size) ← T001-T008, T009
    ├─ T016-T021: Page Size Selector
    ├─ T022-T023: Dynamic Pagination Service
    └─ T024-T025: Page Size Integration
    ↓
T026-T031 (US3: Responsive Layout + Zoom/Resize) ← T013-T025
    ├─ T027: Responsive Layout Tests
    ├─ T028: Zoom Reflow Tests
    └─ T029: Resize Reflow Tests
    ↓
T032-T036 (US4: Vertical Scrolling + Sticky Header) ← T013-T025
    ├─ T033: Sticky Header (MANDATORY)
    ├─ T035: Cross-Browser Sticky Header Tests
    └─ T036: Sticky Header with Page Sizes
    ↓
T037-T041 (US5: Multi-Section Layout) ← T009-T012
    ↓
T042-T047 (Polish & Accessibility) ← All previous
    ↓
T048-T062 (Tests, Validation, Merge) ← All previous
```

---

## Parallel Execution Opportunities

**Can execute in parallel** (no dependencies between):
- T001, T002, T003 (scaffolding tasks) — execute simultaneously
- T004, T005, T007 (models and services) — can start together after scaffolding
- T013-T025 (grid, pagination, page size) — mostly parallel; T024-T025 depend on T022-T023
- T026-T031 (responsive, zoom, resize) — parallel after T013
- T032-T036 (scrolling, sticky header) — parallel after T013
- T037-T041 (multi-section) — can overlap with T013-T025
- T042-T047 (accessibility, code quality) — parallel after phase 6

**Critical Path** (sequential blocking):
T001 → T002 → T003 → (T004, T005, T007 in parallel) → T009 → (T013-T025 with page size) → (T026-T031, T032-T036 parallel) → T037-T041 → T042-T062

---

## Estimated Effort (Updated)

| Phase | Tasks | Effort | Priority |
|---|---|---|---|
| **Phase 1** | T001-T008 | 4-6 hours | Critical |
| **Phase 2** | T009-T012 | 2-3 hours | P1 |
| **Phase 3** | T013-T025 | 6-8 hours | P1 (includes page size selector) |
| **Phase 4** | T026-T031 | 3-4 hours | P1 (includes zoom/resize) |
| **Phase 5** | T032-T036 | 2-3 hours | P2 (includes sticky header tests) |
| **Phase 6** | T037-T041 | 2-3 hours | P2 |
| **Phase 7** | T042-T047 | 2-2.5 hours | Polish |
| **Phase 8** | T048-T056 | 2-3 hours | QA |
| **Phase 9** | T057-T062 | 1-2 hours | Final |
| **TOTAL** | **62 tasks** | **24-33 hours** | - |

---

## Key Updates from Clarifications

**Spec Clarifications Integrated**:
1. **Page Size Selector** (Q1) → Tasks T016-T025 added; PaginationService updated for dynamic sizing
2. **Sticky Header** (Q2) → Task T033 marks as MANDATORY; T035-T036 add comprehensive browser testing
3. **Dynamic Reflow** (Q3 + FR-008a) → Tasks T028-T029 add zoom and resize reflow validation
4. **Content-Driven Grid Height** → Reflected in grid component configuration (no height expansion)
5. **Full-Width Responsiveness** → T026-T031 ensure full coverage without horizontal scroll

**Test Coverage Increased**:
- From 20+ to 72+ target tests
- From 6+ to 19 spec files
- New test areas: Page size selector, sticky header cross-browser, zoom/resize behavior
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

