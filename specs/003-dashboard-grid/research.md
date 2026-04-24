# Research: Dashboard Grid Feature

**Date**: April 24, 2026  
**Feature**: Dashboard Grid (003-dashboard-grid)  
**Source**: Spec clarification and technical planning  

---

## 1. Feature Routing Approach

### Decision: Use `loadComponent` for lazy-loaded route entry

**Rationale**:
- Dashboard is a single, top-level route (`/dashboard`) with no child routes in MVP
- `loadComponent` is more lightweight than `loadChildren` for single-page features
- Supports Angular 21 standalone-first architecture without `NgModule` overhead
- Route is protected by existing `AuthGuard` from login feature

**Implementation**:
```
/dashboard → loadComponent(() => import(...).then(m => m.DashboardPageComponent))
```

**Alternatives Considered**:
- `loadChildren` with feature routing: Overkill for single route; would add directory nesting without benefit
- Eager loading: Violates lazy-loading constitution principle; would inflate initial bundle

**Impact**: Route is lazy-loaded; dashboard code chunk only loads when `/dashboard` is accessed.

---

## 2. State Management Approach

### Decision: Use Angular Signals for local state; no external state library

**Rationale**:
- Feature has only local state (current page, derived page data)
- No cross-feature state sharing needed
- Data is entirely mocked and immutable (no mutations)
- Angular Signals provide modern, performant reactivity without library overhead
- External libraries (NgRx, Akita) would be over-engineered for this MVP

**State Shape** (using Signals):
- `currentPageSignal: Signal<number>` = 1 (tracks current page in pagination)
- `pageDataSignal: Signal<GridRow[]>` = computed from allData + currentPage (derived/computed)
- `isLastPageSignal: Signal<boolean>` = computed (next button disabled state)
- `totalPagesSignal: Signal<number>` = 10 (constant, but Signal for consistency)

**Pattern**:
- DashboardPageComponent creates signals for page state
- GridComponent receives `@Input() data: Signal<GridRow[]>`
- PaginationControlsComponent receives `@Input() onPageChange: (page: number) => void`

**Alternatives Considered**:
- Observable-based (RxJS): Would work, but Signals are more ergonomic for simple local state
- Component-level properties: Would work but less reactive; less testable
- External state library: Over-engineered; adds complexity and bundle size

**Impact**: Clean, reactive architecture; minimal code; no external dependencies.

---

## 3. Data and API Integration

### Decision: MockDataService generates deterministic 100-row dataset; no HTTP integration

**Rationale**:
- Feature spec explicitly requires mocked data only in this phase
- Future feature will add API integration; architecture designed for swap-out
- Client-side pagination on 100 rows is performant enough for MVP
- Deterministic generation ensures consistent test results

**Data Generation Approach**:
- `MockDataService.generateRows(count: number): GridRow[]` returns 100 pre-generated rows
- Rows generated once on service initialization (not lazy)
- Each row has 7 properties: id, name, email, category, status, date, amount
- Data structure is fully deterministic and repeatable

**DTO/Domain Mapping**:
- Single `GridRow` interface serves both transport and domain purposes (no complex mapping needed for mocked data)
- Future API integration can introduce separate DTO types; components remain unchanged

**Error/Loading States**:
- Base state only; no error handling for mocked data (impossible to fail)
- Loading state deferred to post-MVP (all data immediately available)

**Example Data Structure**:
```typescript
interface GridRow {
  id: number;
  name: string;
  email: string;
  category: string;
  status: string;
  date: string;
  amount: number;
}
```

**Alternatives Considered**:
- HTTP mock with `HttpClientTestingModule`: Too much scaffolding for MVP
- Hardcoded array: Would work but generation is more maintainable
- Firebase/Firestore mock: Adds external dependency; not needed

**Impact**: Simple, testable data layer; easy future swap to real API.

---

## 4. UI Composition and Component Structure

### Decision: Feature-local component hierarchy with clear separation

**Component Structure**:

```
DashboardPageComponent (page/container)
├── DashboardIntroComponent (intro section)
└── GridSectionComponent (wrapper)
    ├── GridComponent (presentation)
    └── PaginationControlsComponent (presentation)
```

**Roles**:

1. **DashboardPageComponent** (page/orchestrator):
   - Manages page layout (vertical sections stacking)
   - Initializes pagination and data signals
   - Wires page-level events
   - Standalone, lazy-loaded as route entry point
   - Contains Tailwind layout structure

2. **DashboardIntroComponent** (presentational section):
   - Displays intro/header content above grid
   - Shows static content demonstrating page scrolling behavior
   - Standalone, feature-local
   - Contains Tailwind styling for intro

3. **GridComponent** (presentational):
   - Receives data via `@Input() rows: GridRow[]`
   - Renders CSS Grid with 7 columns
   - Implements fixed header row (sticky positioning)
   - Implements vertical scrolling (`overflow-y-auto`)
   - Standalone, reusable within feature
   - Emits none; purely presentational

4. **PaginationControlsComponent** (presentational):
   - Receives state via `@Input() currentPage: Signal<number>`, `@Input() totalPages: number`
   - Emits `@Output() pageChange: EventEmitter<number>`
   - Displays "Page X of Y", Previous, Next buttons
   - Standalone, feature-local
   - Contains Tailwind button styling

5. **PaginationService** (service):
   - Encapsulates pagination logic (calculate offset, page count, edge cases)
   - Stateless; returns computed values from input
   - Unit-testable math functions

6. **MockDataService** (service):
   - Generates 100-row dataset
   - Accessed by DashboardPageComponent on init
   - Deterministic; same output every time

**Alternatives Considered**:
- All logic in one component: Would violate single-responsibility; hard to test and reuse
- Deeply nested components: Too many layers; adds complexity
- Shared grid library: Premature optimization; first grid usage is local

**Impact**: Clear boundaries; testable; maintainable; future-extensible.

---

## 5. Testing Strategy

### Decision: Comprehensive unit tests covering all non-trivial behavior

**Test Coverage Plan**:

| Component/Service | Test Area | Required |
|---|---|---|
| MockDataService | Data generation (100 rows, 7 columns, deterministic) | Yes |
| PaginationService | Page math, offsets, edge cases, boundary conditions | Yes |
| DashboardPageComponent | Route protection, page rendering, signal initialization, data flow | Yes |
| GridComponent | Column rendering (exactly 7), row display (10 per page), responsive layout, no h-scroll | Yes |
| PaginationControlsComponent | Button rendering, state display ("Page X of Y"), click events | Yes |
| Route protection | AuthGuard integration, unauthenticated redirect, authenticated access | Yes |
| Accessibility | ARIA labels, semantic HTML, keyboard navigation | Partial |

**Test Approach**:
- Unit tests using Vitest (configured in project)
- Angular TestBed for component tests
- Router testing utilities for route behavior
- No E2E tests in MVP (manual testing sufficient)

**Minimum Test Count**: 20+ unit tests across all modules

**Alternatives Considered**:
- Minimal testing (only happy path): Violates constitution; risky for long-term maintenance
- E2E testing only: Too slow; skips unit-level validation
- No accessibility testing: Violates WCAG 2.1 AA requirement

**Impact**: High-quality, maintainable code; long-term confidence in refactors.

---

## 6. Styling Strategy

### Decision: TailwindCSS utilities for all styling; no component-level CSS

**Layout Approach**:

| Element | TailwindCSS Pattern | Why |
|---|---|---|
| Page container | `flex flex-col gap-8 p-6 md:p-8` | Vertical stacking, responsive padding |
| Grid container | `rounded-lg border border-gray-200 bg-white` | Card appearance, containment |
| Grid table | `w-full border-collapse` | Full width, table semantics |
| Grid columns | CSS Grid with `grid-template-columns: repeat(7, 1fr)` | Auto-fit 7 columns, equal width |
| Grid header row | `sticky top-0 bg-gray-50 font-semibold` | Fixed header with sticky positioning |
| Grid body | `overflow-y-auto overflow-x-hidden max-h-96` | Vertical scroll only, constrained height |
| Pagination | `flex justify-center gap-2 mt-4` | Horizontal button layout, spacing |
| Responsive text | `text-sm md:text-base lg:text-lg` | Text size scales with viewport |

**Responsive Breakpoints**:
- Mobile-first approach (base styles apply to all screens)
- `sm`: 640px — Enhanced spacing
- `md`: 768px — Larger fonts, more padding
- `lg`: 1024px — Desktop layout

**Reusable Utility Abstractions**: None for MVP; utilities applied directly to components (risk of over-abstraction).

**Alternatives Considered**:
- Component-level CSS/SCSS: Violates constitution; adds build complexity
- CSS-in-JS library: Not needed; TailwindCSS sufficient
- BEM/utility hybrid: Adds inconsistency; pure utilities are cleaner

**Impact**: Consistent styling, fast development, responsive across all viewports.

---

## 7. Column Auto-Sizing Deep Dive

### Decision: CSS Grid with `grid-template-columns: repeat(7, 1fr)`

**Why This Approach**:
- `1fr` (one fractional unit) divides available space equally among 7 columns
- Columns automatically expand/contract to fill container width
- No fixed widths needed; columns adapt to viewport
- Grid automatically prevents overflow; columns shrink to fit
- Text wraps naturally within auto-sized columns

**Responsive Behavior**:
- On 320px mobile: 7 columns fit (cramped but readable with proper font sizing and padding)
- On 768px tablet: 7 columns fit comfortably
- On 1920px+ desktop: 7 columns spread across full width

**Alternatives Considered**:
- Fixed column widths: Would cause h-scroll on small screens; doesn't adapt
- `auto` sizing: Columns would be different widths based on content (inconsistent)
- Min/max constraints: Adds complexity; `1fr` is simpler and works

**Implementation**:
```css
/* In GridComponent template */
<div class="grid gap-0" style="grid-template-columns: repeat(7, 1fr)">
  <!-- 7 columns, equal width distribution -->
</div>

/* Wrapping container with scroll control */
<div class="overflow-y-auto overflow-x-hidden max-h-96">
  <!-- Grid here -->
</div>
```

**Impact**: Responsive columns, no horizontal scroll, readable on all screen sizes.

---

## Constitutional Alignment

All decisions align with project constitution:

✓ **Angular 21 Standalone-First**: All components standalone, no NgModule  
✓ **Feature-Based Architecture**: Feature lives under `src/app/features/dashboard`  
✓ **Lazy-Loaded Routing**: Route is lazy-loaded via `loadComponent`  
✓ **TailwindCSS Primary**: All styling via utilities, no component CSS  
✓ **Mandatory Unit Testing**: 20+ tests covering all non-trivial behavior  
✓ **Strict Linting**: TypeScript strict + Angular template strict enforced  
✓ **Clear Separation**: Page, services, components have distinct roles  

---

## Decision Log

| Date | Decision | Rationale | Status |
|---|---|---|---|
| 2026-04-24 | `loadComponent` routing | Lightweight, standalone-first fit | Approved |
| 2026-04-24 | Angular Signals for state | Modern, no library overhead | Approved |
| 2026-04-24 | Deterministic mock data | Testable, simple, future-proof | Approved |
| 2026-04-24 | TailwindCSS utilities only | Consistent, fast, constitution-compliant | Approved |
| 2026-04-24 | CSS Grid 7-column layout | Responsive, no fixed widths, no h-scroll | Approved |
| 2026-04-24 | 20+ unit tests | Constitution requirement, quality gate | Approved |

---

## Next Steps

1. ✅ Research complete; all decisions documented
2. ▶️ Phase 1: Generate `data-model.md`, `quickstart.md`
3. ▶️ Phase 2: Generate `tasks.md` via `/speckit.tasks`
4. ▶️ Implementation begins with task execution

