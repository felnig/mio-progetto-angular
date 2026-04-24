<!-- SPECKIT START -->
**Current Feature Plan**: specs/003-dashboard-grid/plan.md

For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan.

**Key Details**:
- Feature: Dashboard Grid (protected route, responsive data grid, mock data, pagination)
- Implementation: Angular 21 standalone-first, client-side pagination (10 rows/page), TailwindCSS responsive design, lazy-loaded route
- Location: src/app/features/dashboard/
- Routes: /dashboard (protected, requires AuthGuard from login feature), /login (existing)
- Layout: Vertical multi-section page (intro section + grid section), independent page/grid scrolling
- Grid: 7 columns, 100 mocked rows, CSS Grid auto-fit layout, fixed header (if feasible), vertical scroll only
- Services: MockDataService (100-row generation), PaginationService (client-side 10 rows/page), GridComponent (responsive presentation)
- Architecture: Feature-based, lazy-loaded route, Standalone components, TailwindCSS utilities, no component CSS
- Testing: 20+ unit tests required (MockDataService, PaginationService, DashboardPageComponent, GridComponent, route protection, accessibility)
- Data: Entirely mocked, local to feature, no HTTP calls, no backend dependency, deterministically generated
<!-- SPECKIT END -->
