# Dashboard Grid Feature - Developer Quick Start

**Feature**: Dashboard Grid (Feature 003)  
**Framework**: Angular 21 (Standalone)  
**Status**: ✅ Production Ready

---

## Quick Start (5 minutes)

### 1. Install & Setup
```bash
cd c:\Progetti\Sperimentations\mio-progetto-angular\mio-progetto-angular

# Install dependencies
npm install

# Start development server
npm start

# Navigate to http://localhost:4200
```

### 2. Access Dashboard
1. Login first (route protected by AuthGuard)
2. Navigate to `/dashboard`
3. View 100 mocked rows in responsive grid

### 3. Feature Overview
```
Dashboard Page (lazy-loaded route /dashboard)
├── Intro Section (header with branding)
└── Grid Section
    ├── Page Size Selector (10/20/50 rows)
    ├── Pagination Controls (prev/next)
    └── Data Grid (7 columns × paginated rows)
        ├── ID | Name | Email | Category | Status | Date | Amount
        └── Sticky header, vertical scroll only
```

---

## File Structure

### Core Implementation (10 files)

```
src/app/features/dashboard/
│
├── dashboard.routes.ts                          # Entry point - lazy-loaded route
│   └── Imports DashboardPageComponent
│
├── models/
│   └── grid.model.ts                            # TypeScript interfaces
│       ├── GridRow (7 properties)
│       ├── GridData (rows, totalRows, pageSize)
│       └── PaginationState (currentPage, totalPages, isFirstPage, isLastPage)
│
├── services/
│   ├── mock-data.service.ts                     # 100-row deterministic generation
│   │   └── generateRows(count: number): GridRow[]
│   │
│   └── pagination.service.ts                    # Client-side pagination
│       ├── calculateOffset(page, pageSize): number
│       ├── sliceData(data, page, pageSize): GridRow[]
│       └── getPaginationState(page, totalRows, pageSize): PaginationState
│
├── pages/
│   └── dashboard-page.component.ts              # Main container with Signals
│       ├── currentPageSignal: signal(1)
│       ├── pageSizeSignal: signal(10)
│       ├── pageData: computed()                 # Paginated rows
│       └── paginationState: computed()          # Navigation state
│
└── components/
    ├── grid/
    │   ├── grid.component.ts                    # 7-column CSS Grid
    │   │   ├── selector: 'app-grid'
    │   │   ├── @Input() rows: GridRow[]
    │   │   └── Sticky header, vertical scroll
    │   │
    │   └── grid.component.html                  # Grid template
    │       ├── 7-column layout
    │       ├── Sticky headers
    │       └── @for loop for rows
    │
    ├── dashboard-intro/
    │   ├── dashboard-intro.component.ts         # Header section
    │   └── dashboard-intro.component.html
    │
    ├── page-size-selector/
    │   ├── page-size-selector.component.ts      # Dropdown [10, 20, 50]
    │   │   ├── @Input() currentPageSize: number
    │   │   └── @Output() pageSizeChange: EventEmitter<number>
    │   │
    │   └── page-size-selector.component.html
    │
    └── pagination-controls/
        ├── pagination-controls.component.ts     # Navigation controls
        │   ├── @Input() currentPage, totalPages
        │   ├── @Output() previousPage, nextPage
        │   └── Previous/Next buttons, page indicator
        │
        └── pagination-controls.component.html

Total: 10 .ts files + 4 .html template files
```

### Testing (19 test files, 153 tests)

```
src/app/features/dashboard/__tests__/

Service Tests:
├── mock-data.service.spec.ts          # 5 tests: generation, determinism
└── pagination.service.spec.ts         # 5 tests: calculations, edge cases

Component Tests:
├── grid.component.spec.ts             # Data structure, rendering
├── dashboard-page.component.spec.ts   # Signals, computed values
├── page-size-selector.component.spec.ts
├── pagination-controls.component.spec.ts
└── dashboard-intro.component.spec.ts

Route Tests:
└── dashboard.routes.spec.ts           # AuthGuard, lazy loading

Integration Tests:
├── page-size-integration.spec.ts      # Full pagination flow
├── pagination.integration.spec.ts     # Page navigation
└── mock-data.grid.integration.spec.ts # Data correctness

Responsive Tests:
├── responsive-layout.spec.ts          # Viewport breakpoints
├── zoom-reflow.spec.ts                # Zoom levels
└── resize-reflow.spec.ts              # Dynamic resize

Behavior Tests:
├── sticky-header-browsers.spec.ts     # Browser compatibility
├── sticky-header-page-sizes.spec.ts   # Header with different sizes
├── vertical-scrolling.spec.ts         # Scroll behavior
├── multi-section-layout.spec.ts       # Layout structure
├── scroll-behavior.spec.ts            # Independent scrolling
└── accessibility.spec.ts              # WCAG 2.1 AA
```

---

## Common Development Tasks

### Task 1: Modify Pagination Page Sizes

**File**: `src/app/features/dashboard/components/page-size-selector/page-size-selector.component.ts`

```typescript
// Current: availablePageSizes = [10, 20, 50];
// Change to: availablePageSizes = [15, 30, 60];

export class PageSizeSelectorComponent {
  @Input() currentPageSize: number = 10;
  @Output() pageSizeChange = new EventEmitter<number>();
  
  availablePageSizes = [15, 30, 60];  // ← Modify here
  // ...
}
```

Then update tests:
```bash
# Update page-size-selector.component.spec.ts to test new sizes
# Update all integration tests expecting 5 pages (100/20) to 3-4 pages
npm run test
```

### Task 2: Add More Mock Data Columns

**File**: `src/app/features/dashboard/models/grid.model.ts`

```typescript
// Add new property to GridRow interface
export interface GridRow {
  id: number;
  name: string;
  email: string;
  category: string;
  status: 'Active' | 'Inactive' | 'Pending';
  date: string;
  amount: number;
  // ADD HERE:
  department?: string;
  phone?: string;
}
```

**File**: `src/app/features/dashboard/services/mock-data.service.ts`

```typescript
// Add generation logic
const row: GridRow = {
  // ... existing fields
  department: `Dept ${categoryIndex}`,
  phone: `555-000${String(i).padStart(4, '0')}`,
};
```

**File**: `src/app/features/dashboard/components/grid/grid.component.ts`

```typescript
// Add new columns to grid template
// Update grid-cols-7 to grid-cols-9 (or more)
// Add header and data cells for new columns
```

### Task 3: Change Grid Height

**File**: `src/app/features/dashboard/components/grid/grid.component.ts`

```typescript
// Current: max-height: 500px
// Change to: max-height: 600px or max-h-96 → max-h-[600px]

template: `
  <div class="overflow-y-auto overflow-x-hidden" style="max-height: 600px;">
    // ...
  </div>
`
```

### Task 4: Update Mock Data Generation

**File**: `src/app/features/dashboard/services/mock-data.service.ts`

```typescript
// Change number of rows
generateRows(count: number = 50): GridRow[] {  // Change 100 → 50
  // ... rest remains same
}

// Update dashboard-page to load different count
// ngOnInit(): void {
//   const data = this.mockDataService.generateRows(50);  // ← Change here
```

### Task 5: Add Sorting to Grid

1. Add `@Input() sortBy` to GridComponent
2. Add sort icons to header cells
3. Update grid template to apply `@if` conditions for sort icons
4. Add `@Output() sort: EventEmitter` 
5. Listen in DashboardPageComponent to sort pageData
6. Add sorting tests

---

## Testing & Debugging

### Run All Tests
```bash
npm run test
# or
npx vitest run
```

### Run Dashboard Tests Only
```bash
npx vitest run "src/app/features/dashboard/__tests__"
```

### Run Specific Test File
```bash
npx vitest run "src/app/features/dashboard/__tests__/grid.component.spec.ts"
```

### Watch Mode (Live Reload)
```bash
npm run test -- --watch
```

### Generate Coverage Report
```bash
npx vitest run --coverage
```

### Debug in Browser
```bash
npm start
# Open DevTools (F12)
# Set breakpoints in Components tab or Sources tab
# Use console to inspect Signals:
//   document.querySelector('app-dashboard-page').__ngContext__[8]
```

---

## Key Patterns & APIs

### Using Signals (Angular 21)

```typescript
import { signal, computed, effect } from '@angular/core';

// Create a signal
const count = signal(0);

// Read signal value
console.log(count());  // 0

// Update signal
count.set(5);
count.update(v => v + 1);  // 6

// Computed signal (auto-updates when dependencies change)
const doubled = computed(() => count() * 2);

// Effect (side effect when dependencies change)
effect(() => {
  console.log('Count changed:', count());
});
```

### Using PaginationService

```typescript
import { PaginationService } from './services/pagination.service';

constructor(private paginationService: PaginationService) {}

// Calculate page offset
const offset = this.paginationService.calculateOffset(2, 10);  // 10

// Slice data for page
const pageData = this.paginationService.sliceData(allData, 2, 10);

// Get pagination state
const state = this.paginationService.getPaginationState(2, 100, 10);
// Returns: { currentPage: 2, pageSize: 10, totalPages: 10, isFirstPage: false, isLastPage: false }
```

### Using MockDataService

```typescript
import { MockDataService } from './services/mock-data.service';

constructor(private mockDataService: MockDataService) {}

ngOnInit(): void {
  // Generate 100 deterministic rows
  const rows = this.mockDataService.generateRows(100);
  
  // Use in signal
  this.allDataSignal.set(rows);
}
```

### Component Input/Output Pattern

```typescript
@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule],
  template: `...`
})
export class MyComponent {
  @Input() data: GridRow[] = [];
  @Input() pageSize: number = 10;
  @Output() pageChange = new EventEmitter<number>();
  
  onPageClick(page: number) {
    this.pageChange.emit(page);
  }
}
```

---

## Troubleshooting

### Issue: Route Not Found
```
Error: Cannot match any routes. URL Segment: 'dashboard'
```

**Solution**: Ensure `app.routes.ts` imports `DASHBOARD_ROUTES`:
```typescript
import { DASHBOARD_ROUTES } from './features/dashboard/dashboard.routes';

export const routes: Routes = [
  ...DASHBOARD_ROUTES,  // ← Must be included
  // ... other routes
];
```

### Issue: AuthGuard Always Redirects
```
Infinite redirect loop on /dashboard
```

**Solution**: Check login feature AuthService is configured correctly

### Issue: Mock Data Not Loading
```
Grid shows "No data available"
```

**Solution**: Verify ngOnInit is called:
```typescript
ngOnInit(): void {
  const data = this.mockDataService.generateRows(100);
  this.allDataSignal.set(data);  // ← Must set signal
}
```

### Issue: Pagination Doesn't Work
```
nextPage() doesn't advance to next page
```

**Solution**: Verify signal is being updated:
```typescript
goToNextPage(): void {
  const current = this.currentPageSignal();
  const total = this.paginationState().totalPages;
  if (current < total) {
    this.currentPageSignal.set(current + 1);  // ← Must call set()
  }
}
```

---

## Performance Tips

1. **Lazy Load Route**: Dashboard only loads when /dashboard is visited
2. **Client-Side Pagination**: 100 rows fit in memory (no scroll performance hit)
3. **CSS Grid**: Better performance than table for large datasets
4. **Signals**: Fine-grained reactivity (only affected parts re-render)
5. **OnPush Detection**: Consider adding `ChangeDetectionStrategy.OnPush` for better performance

---

## Style Customization

### Colors
```bash
# Update Tailwind config: tailwind.config.ts
# Change primary color scheme
# Example: Change bg-gray-50 → bg-blue-50
```

### Spacing
```bash
# Adjust padding/margin classes
# Current: px-2 sm:px-3
# Change to: px-4 sm:px-6 for more spacing
```

### Typography
```bash
# Current header: text-lg font-semibold
# Change to: text-xl font-bold for larger header
```

### Grid Column Width
```typescript
// Current: repeat(7, 1fr)  ← Equal width columns
// Change to: repeat(7, minmax(150px, 1fr)) for minimum column width
```

---

## Next Steps

1. **Complete Onboarding**: Read this guide fully
2. **Run Locally**: `npm start` and test features
3. **Explore Code**: Review each component/service
4. **Run Tests**: `npm run test` to verify environment
5. **Make Changes**: Try modifying page sizes or adding features
6. **Ask Questions**: Refer to architecture docs if confused

---

## Resources

- [Angular Documentation](https://angular.io/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Vitest Documentation](https://vitest.dev)
- [Feature Specification](../specs/003-dashboard-grid/spec.md)
- [Implementation Plan](../specs/003-dashboard-grid/plan.md)
- [Deployment Report](./DEPLOYMENT_REPORT.md)
- [Deployment Checklist](./DEPLOYMENT_CHECKLIST.md)

---

**Last Updated**: 2026-04-25  
**Maintained By**: Angular Dashboard Team  
**Questions?** Check DEPLOYMENT_REPORT.md for support contacts
