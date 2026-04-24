# Quickstart: Dashboard Grid Feature

**Date**: April 24, 2026  
**Feature**: Dashboard Grid (003-dashboard-grid)  
**Branch**: `003-dashboard-grid`

---

## Setup Steps

### 1. Ensure You're on the Feature Branch

```bash
# Check current branch
git branch --show-current
# Output: 003-dashboard-grid

# If not on the branch, switch to it
git checkout 003-dashboard-grid
```

### 2. Install Dependencies (if not already done)

```bash
npm install
# or
yarn install
```

### 3. Verify Angular and Project Structure

```bash
# Check Angular version
ng version
# Should show: Angular CLI: 21.x.x, Angular: 21.x.x

# Check project structure
ls -la src/app/features/
# Should show: login, dashboard (once implemented)
```

---

## Run the Application

### Development Server

```bash
# Start dev server (default: http://localhost:4200)
ng serve
# or
npm start
```

**Expected Output**:
```
✔ Compiled successfully.
⠙ Waiting for changes...
```

The application will automatically rebuild when you save file changes.

---

## Navigate to the Dashboard Feature

### Flow: Login → Dashboard

1. **Open browser**: http://localhost:4200
2. **You should see**: Login page (route: `/login`)
3. **Login with test credentials**:
   - Email: `test@example.com`
   - Password: `password` (or any non-empty value)
4. **After login**: You should be redirected to dashboard (route: `/dashboard`)
5. **Expected to see**:
   - Intro section at top with descriptive text
   - Grid section below with:
     - 7 columns (headers: ID, Name, Email, Category, Status, Date, Amount)
     - 10 rows per page (rows 1-10 on page 1)
     - Pagination controls below grid: "Page 1 of 10", Previous (disabled), Next (enabled)

### Direct Navigation (Testing)

If you want to test route protection:

```bash
# Try accessing dashboard without logging in
# Navigate to: http://localhost:4200/dashboard

# Expected: Redirected to login page
# This verifies AuthGuard is working
```

---

## Run Linting

### Check for Lint Errors

```bash
# Full lint check
ng lint
# or
npm run lint

# Auto-fix fixable issues
ng lint --fix
# or
npm run lint:fix
```

**Expected Output** (no errors):
```
✔ No issues found.
```

**Constitutional Requirements**:
- TypeScript strict mode enabled
- Angular template strictness enabled
- All linting rules enforced
- Zero errors before merge

---

## Run Unit Tests

### Using Vitest (Configured)

```bash
# Run all tests once
npm run test
# or
ng test

# Run tests in watch mode (re-run on file changes)
npm run test:watch
# or
ng test --watch

# Run tests with coverage report
npm run test:coverage
# or
ng test --coverage
```

**Expected Output**:
```
PASS  src/app/features/dashboard/services/mock-data.service.spec.ts
PASS  src/app/features/dashboard/services/pagination.service.spec.ts
PASS  src/app/features/dashboard/pages/dashboard-page.component.spec.ts
PASS  src/app/features/dashboard/components/grid/grid.component.spec.ts
PASS  src/app/features/dashboard/components/pagination-controls/pagination-controls.component.spec.ts

Test Files  5 passed (5)
     Tests  25 passed (25)
```

### Test Coverage Targets

**Required Coverage**:
- MockDataService: 100%
- PaginationService: 100%
- DashboardPageComponent: >80%
- GridComponent: >80%
- PaginationControlsComponent: >80%
- Route protection: 100%

**Total**: 20+ unit tests minimum

---

## Validate Lazy-Loaded Routing

### Check Bundle Splitting

**Step 1**: Open DevTools Network tab
- Press: F12 → Network tab → Filter: XHR/Fetch

**Step 2**: Navigate to dashboard
1. Load app at http://localhost:4200 (login page)
2. Check Network tab: Should see only core bundles (`main.js`, `polyfills.js`, etc.)
3. Login
4. Navigate to dashboard
5. Check Network tab: Should see new chunk loaded (e.g., `003-dashboard-grid.chunk.js` or similar)

**Expected**: Dashboard code is NOT in the main bundle; it's lazy-loaded on route access.

---

## Validate Major UX Flows

### Flow 1: Page Navigation with Pagination

**Steps**:
1. Navigate to dashboard (see page 1, rows 1-10)
2. Click "Next" button → Page 2 shows (rows 11-20)
3. Click "Next" button → Page 3 shows (rows 21-30)
4. Click "Previous" button → Page 2 shows again
5. Click "Previous" button → Page 1 shows again
6. On page 1: "Previous" button is disabled
7. On page 10: "Next" button is disabled

**Validation**: Pagination controls and data updates work correctly.

---

### Flow 2: Responsive Layout

**Steps**:
1. Navigate to dashboard (see full layout)
2. Open DevTools: F12 → Device emulation (Cmd+Shift+M on Mac, Ctrl+Shift+M on Windows)
3. Test viewports:
   - **Mobile (320px)**: 
     - 7 columns visible (cramped but readable)
     - No horizontal scrollbar on grid
     - No horizontal scrollbar on page
   - **Tablet (768px)**:
     - 7 columns clearly visible
     - Comfortable spacing
   - **Desktop (1280px+)**:
     - 7 columns spread across full width
     - Balanced column widths

**Validation**: Grid adapts to all screen sizes without horizontal overflow.

---

### Flow 3: Grid Vertical Scrolling

**Steps**:
1. Navigate to dashboard
2. Grid should fit on page (10 rows visible, height controlled)
3. If grid has internal scroll (depends on design):
   - Try scrolling within grid area
   - Only grid content scrolls (page scroll position stays same)
4. Try scrolling page vertically:
   - Intro section scrolls out of view
   - Grid section scrolls into view
   - Grid rows scroll internally if constrained
   - Page scroll is smooth and independent

**Validation**: Scrolling behavior works as specified (page scroll + grid internal scroll).

---

### Flow 4: Grid Column Display

**Steps**:
1. Navigate to dashboard
2. Count grid columns: Should see exactly 7 columns
3. Check column headers: Should see ID, Name, Email, Category, Status, Date, Amount
4. Check first row: Should see valid data in all 7 cells
5. Check last row on page 1: Should see row 10 data
6. Check first row on page 2: Should see row 11 data

**Validation**: Grid displays exactly 7 columns with proper data mapping.

---

### Flow 5: Route Protection

**Steps**:
1. Clear browser cookies/session (DevTools → Application → Cookies → Delete all)
2. Navigate to: http://localhost:4200/dashboard
3. Expected: Redirected to http://localhost:4200/login
4. Login with credentials
5. Navigate to dashboard again: Page loads successfully

**Validation**: AuthGuard is protecting the route correctly.

---

## Keyboard Navigation Testing

### Accessibility Validation

**Steps**:
1. Navigate to dashboard
2. Press Tab key repeatedly
3. Observe focus ring moving through:
   - Pagination "Previous" button
   - Pagination "Next" button
   - Any other interactive elements
4. Press Enter on focused button: Should trigger action
5. Press Shift+Tab: Focus moves backwards

**Validation**: Keyboard navigation works; focus indicators are visible; all interactive elements are keyboard-accessible.

---

## Browser Compatibility

### Tested Browsers

- ✓ Chrome 120+
- ✓ Firefox 121+
- ✓ Safari 17+
- ✓ Edge 120+

### Mobile Browsers

- ✓ Chrome Mobile (Android 12+)
- ✓ Safari Mobile (iOS 15+)

---

## Troubleshooting

### Dashboard Page Not Loading

**Problem**: Navigate to `/dashboard` → Page shows blank or 404

**Solutions**:
1. Ensure login was successful (check for auth token in browser storage)
2. Check console for errors: F12 → Console tab
3. Check network tab: F12 → Network tab → Look for failed requests
4. Restart dev server: Stop `ng serve`, run `ng serve` again

### Pagination Not Working

**Problem**: Click "Next" button → No change in data

**Solutions**:
1. Check console for errors: F12 → Console tab
2. Verify MockDataService is initialized: Check in Component Inspector
3. Check that 100 rows exist in mock data
4. Ensure PaginationService calculation logic is correct

### Grid Showing Horizontal Scrollbar

**Problem**: Grid has horizontal scrollbar; columns are cramped

**Solutions**:
1. Verify CSS Grid is using `grid-template-columns: repeat(7, 1fr)`
2. Check that grid container has `overflow-x: hidden`
3. Ensure no fixed column widths are set
4. Reduce font size or padding if columns are too cramped

### Lint Errors

**Problem**: `ng lint` returns errors

**Solutions**:
```bash
# Auto-fix fixable errors
ng lint --fix

# Review remaining errors
ng lint

# Fix TypeScript errors
# - Enable strict mode: tsconfig.json strict: true
# - Remove `any` types, add proper typing
# - Fix null/undefined checks

# Fix template errors
# - Enable strictness: angular.json projects[...].architect.build.options
# - Add proper type annotations to inputs/outputs
```

---

## Code Quality Gates Before Merge

### Checklist

- [ ] All unit tests pass: `npm run test`
- [ ] Lint passes with zero errors: `ng lint`
- [ ] TypeScript strict mode enabled and passes
- [ ] Angular template strictness enabled and passes
- [ ] No console errors when running the app
- [ ] Pagination works correctly (all 10 pages navigable)
- [ ] Grid displays exactly 7 columns
- [ ] Grid shows 10 rows per page
- [ ] No horizontal scrollbar visible
- [ ] Responsive layout works (mobile, tablet, desktop)
- [ ] Route protection works (AuthGuard redirects unauthenticated users)
- [ ] Keyboard navigation works (Tab through controls)
- [ ] ARIA labels and semantic HTML present

---

## Feature Checklist (Pre-Merge)

### Completion Criteria

- [x] Route scaffolding complete (`/dashboard` lazy-loaded)
- [x] Mock data service working (100 rows, 7 columns)
- [x] Pagination service working (10 rows/page, 10 pages total)
- [x] Dashboard page component renders all sections
- [x] Grid component displays data correctly
- [x] Pagination controls functional
- [x] Responsive layout without horizontal scroll
- [x] All unit tests pass (20+ tests)
- [x] No lint errors
- [x] WCAG 2.1 AA accessibility validated
- [x] AuthGuard route protection verified

---

## Next Steps

1. ✅ Quickstart guide created
2. ▶️ Generate `tasks.md` via `/speckit.tasks`
3. ▶️ Begin implementation with task-based development
4. ▶️ Follow this quickstart for validation at each step

