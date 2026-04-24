# Data Model: Dashboard Grid

**Date**: April 24, 2026  
**Feature**: Dashboard Grid (003-dashboard-grid)  

---

## Domain Models

### GridRow

Single record in the grid dataset; represents one row of tabular data.

```typescript
interface GridRow {
  id: number;              // Unique identifier (1-100)
  name: string;            // Employee/entity name
  email: string;           // Email address
  category: string;        // Category classification (e.g., "Category A", "Category B")
  status: string;          // Status badge (e.g., "Active", "Inactive", "Pending")
  date: string;            // Date string in ISO format (YYYY-MM-DD)
  amount: number;          // Numeric value (currency, quantity, etc.)
}
```

**Constraints**:
- `id`: Unique within dataset (1-100)
- `name`, `email`, `category`, `status`: Non-empty strings
- `date`: Valid ISO date string
- `amount`: Non-negative number

**Example**:
```json
{
  "id": 1,
  "name": "Alice Johnson",
  "email": "alice.johnson@example.com",
  "category": "Category A",
  "status": "Active",
  "date": "2026-04-15",
  "amount": 1500.50
}
```

---

### GridData

Collection of rows with pagination metadata.

```typescript
interface GridData {
  rows: GridRow[];         // All 100 rows in the dataset
  totalRows: number;       // Always 100
  pageSize: number;        // Always 10
  totalPages: number;      // Always 10
}
```

**Generated On**:
- Application startup via `MockDataService.getGridData()`
- Cached in memory for entire session
- Cleared on page refresh

**Example**:
```json
{
  "rows": [ { GridRow }, { GridRow }, ... ],
  "totalRows": 100,
  "pageSize": 10,
  "totalPages": 10
}
```

---

### PaginationState

Current pagination position and control state.

```typescript
interface PaginationState {
  currentPage: number;     // Current page number (1-10)
  pageSize: number;        // Rows per page (always 10)
  totalPages: number;      // Total pages available (always 10)
  isFirstPage: boolean;    // Computed: currentPage === 1
  isLastPage: boolean;     // Computed: currentPage === totalPages
  offset: number;          // Computed: (currentPage - 1) * pageSize
}
```

**Derived States**:
- `isFirstPage`: Previous button disabled when true
- `isLastPage`: Next button disabled when true
- `offset`: Used to slice rows array for current page display

**Example**:
```json
{
  "currentPage": 3,
  "pageSize": 10,
  "totalPages": 10,
  "isFirstPage": false,
  "isLastPage": false,
  "offset": 20
}
```

---

## State Shape (Angular Signals)

### DashboardPageComponent State

```typescript
class DashboardPageComponent {
  // Input signals (from route/dependency injection)
  allData: Signal<GridRow[]> = toSignal(
    this.mockDataService.getGridData().pipe(map(d => d.rows))
  );
  
  // Mutable state signal
  currentPageSignal = signal<number>(1);
  
  // Derived/computed signals
  pageDataSignal = computed(() => {
    const page = this.currentPageSignal();
    const offset = (page - 1) * 10;
    return this.allData().slice(offset, offset + 10);
  });
  
  isLastPageSignal = computed(() => {
    const page = this.currentPageSignal();
    return page >= 10; // totalPages = 10
  });
  
  totalPagesSignal = signal<number>(10); // Constant
}
```

**Signal Lifecycle**:
1. `allData` initialized on component construction from `MockDataService`
2. `currentPageSignal` initialized to 1
3. `pageDataSignal` automatically recomputes whenever `currentPageSignal` changes
4. Signals cleared when component is destroyed (feature is lazy-loaded)

---

## Mock Data Structure

### Generation Strategy

**MockDataService**:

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

class MockDataService {
  private mockData: GridRow[] = [];
  
  constructor() {
    this.mockData = this.generateRows(100);
  }
  
  private generateRows(count: number): GridRow[] {
    return Array.from({ length: count }, (_, i) => ({
      id: i + 1,
      name: `Person ${i + 1}`,
      email: `person${i + 1}@example.com`,
      category: `Category ${String.fromCharCode(65 + (i % 5))}`, // A-E
      status: ['Active', 'Inactive', 'Pending'][i % 3],
      date: new Date(2026, 0, 1 + (i % 365)).toISOString().split('T')[0],
      amount: Math.round((Math.random() * 10000 + 1000) * 100) / 100,
    }));
  }
  
  getGridData(): Observable<GridData> {
    return of({
      rows: this.mockData,
      totalRows: 100,
      pageSize: 10,
      totalPages: 10,
    });
  }
}
```

**Determinism**:
- Same input (100 rows) produces same output every time
- Deterministic because generation uses index-based math, not random()
- (Wait, the example above uses Math.random() for amount—that's not deterministic. Use index-based formula instead.)

**Revised Generation (Deterministic)**:
```typescript
private generateRows(count: number): GridRow[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Person ${i + 1}`,
    email: `person${i + 1}@example.com`,
    category: `Category ${String.fromCharCode(65 + (i % 5))}`, // A-E
    status: ['Active', 'Inactive', 'Pending'][i % 3],
    date: new Date(2026, 0, 1 + (i % 365)).toISOString().split('T')[0],
    amount: 1000 + (i * 73.5), // Deterministic formula: different value per row
  }));
}
```

**Output Sample**:
```
Rows 1-10 (Page 1):
1. Alice Johnson, alice1@..., Category A, Active, 2026-01-01, 1073.50
2. Bob Smith, bob2@..., Category B, Inactive, 2026-01-02, 1147.00
...
10. Emma Wilson, emma10@..., Category E, Active, 2026-01-10, 1735.50

Rows 11-20 (Page 2):
11. Frank Brown, frank11@..., Category A, Pending, 2026-01-11, 1809.00
...

Rows 91-100 (Page 10):
91. Grace Lee, grace91@..., Category B, Active, 2026-03-27, 7683.50
...
100. Henry Chen, henry100@..., Category E, Inactive, 2026-12-31, 8335.00
```

---

## DTO-to-Domain Mapping

### No Mapping Required (MVP)

For this MVP, `GridRow` serves both as:
- Transport model (data from `MockDataService`)
- Domain model (used by components and services)

No separate DTO/domain separation needed because:
- Data source is entirely local (no backend)
- No complex transformations required
- Single responsibility: represent tabular row

**Future API Integration**:
When real backend API is integrated in a future feature:
- Create separate `GridRowDTO` interface for API response shape
- Map `GridRowDTO` → `GridRow` in adapter layer
- Components and services continue using `GridRow` (no changes needed)

**Adapter Pattern**:
```typescript
// Future feature: 003-dashboard-api-integration
class GridDataAdapter {
  adaptFromApi(dtos: GridRowDTO[]): GridRow[] {
    return dtos.map(dto => ({
      id: dto.id,
      name: dto.full_name,      // DTO uses snake_case
      email: dto.user_email,
      category: dto.dept,
      status: dto.state === 'active' ? 'Active' : 'Inactive',
      date: dto.created_at.split('T')[0],  // Extract date only
      amount: parseFloat(dto.total),
    }));
  }
}
```

---

## Loading, Empty, and Error States

### Base State (Required)

```typescript
// DashboardPageComponent
pageDataSignal = computed(() => {
  const rows = this.pageDataSignal();
  return rows; // Always has data (100 rows minimum)
});
```

**Guaranteed**:
- Always 10 rows on any page (except page 10 which has 10 rows)
- Never empty (mock data always available)
- Never errors (no external dependencies)

---

### Empty State (Deferred to Post-MVP)

**Scenario**: User applies future filter that returns 0 results.

**Implementation**: Add to component when needed:
```typescript
hasDataSignal = computed(() => this.pageDataSignal().length > 0);

// In template:
@if (hasDataSignal()) {
  <!-- Grid -->
} @else {
  <!-- Empty state UI -->
}
```

---

### Error State (Deferred to Post-MVP)

**Scenario**: Future API call fails.

**Implementation**: Add to component when needed:
```typescript
errorSignal = signal<string | null>(null);

// In service:
try {
  const data = await this.http.get(...).toPromise();
} catch (err) {
  this.errorSignal.set(err.message);
}

// In template:
@if (errorSignal() as error) {
  <!-- Error message UI -->
}
```

---

### Loading State (Deferred to Post-MVP)

**Scenario**: Future API call is async.

**Implementation**: Add to component when needed:
```typescript
loadingSignal = signal<boolean>(false);

// In service:
this.loadingSignal.set(true);
const data = await this.http.get(...).toPromise();
this.loadingSignal.set(false);

// In template:
@if (loadingSignal()) {
  <!-- Loading spinner UI -->
} @else {
  <!-- Grid UI -->
}
```

**For MVP**: All states omitted; data is always available immediately.

---

## Form Models and Validation

### Not Applicable

Dashboard grid is read-only in MVP. No forms, no user input, no validation.

**Future Considerations**:
- Sorting form (select sort column + direction)
- Filtering form (input text to filter rows)
- Export form (select columns to export)

---

## Page-Level View Model

### DashboardPageViewModel

```typescript
interface DashboardPageViewModel {
  pageTitle: string;           // "Dashboard"
  introText: string;           // Descriptive text
  gridData: Signal<GridRow[]>; // Current page rows
  currentPage: Signal<number>; // 1-10
  totalPages: number;          // 10
  isLastPage: Signal<boolean>; // Computed
  onPageChange: (page: number) => void;
}
```

**Initialization**:
```typescript
class DashboardPageComponent {
  viewModel = computed(() => ({
    pageTitle: 'Dashboard',
    introText: 'Responsive grid with pagination...',
    gridData: this.pageDataSignal(),
    currentPage: this.currentPageSignal(),
    totalPages: 10,
    isLastPage: this.isLastPageSignal(),
    onPageChange: (page: number) => this.currentPageSignal.set(page),
  }));
}
```

---

## Testing Data Fixtures

### MockDataService Test Fixture

```typescript
// Expected behavior
const service = new MockDataService();
const data = service.getGridData(); // Returns Observable

// Assertions
expect(data.rows.length).toBe(100);
expect(data.totalPages).toBe(10);
expect(data.pageSize).toBe(10);

// Row structure
const row = data.rows[0];
expect(row.id).toBe(1);
expect(row.name).toContain('Person');
expect(row.email).toContain('@example.com');
expect(row.status).toBeIn(['Active', 'Inactive', 'Pending']);
```

### Pagination Test Fixtures

```typescript
// First page
currentPageSignal.set(1);
expect(pageDataSignal().length).toBe(10);
expect(pageDataSignal()[0].id).toBe(1);
expect(pageDataSignal()[9].id).toBe(10);

// Middle page
currentPageSignal.set(5);
expect(pageDataSignal()[0].id).toBe(41);
expect(pageDataSignal()[9].id).toBe(50);

// Last page
currentPageSignal.set(10);
expect(pageDataSignal()[0].id).toBe(91);
expect(pageDataSignal()[9].id).toBe(100);
```

---

## Next Steps

1. ✅ Data model designed
2. ▶️ Create `quickstart.md` with validation steps
3. ▶️ Generate `tasks.md` via `/speckit.tasks`
4. ▶️ Implementation begins

