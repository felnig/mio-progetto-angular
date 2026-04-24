# Implementation Tasks: User Authentication with UI/UX Refinement

**Feature**: User Authentication with Centered Responsive UI  
**Branch**: `001-user-authentication-refinement`  
**Date**: 2026-04-24 (Regenerated)  
**Base Spec**: [spec.md](spec.md) | [plan.md](plan.md) | [data-model.md](data-model.md)  
**Session Strategy**: ✅ **In-Memory Only** (No localStorage/sessionStorage persistence)  
**UI Framework**: TailwindCSS (utility-first, no component CSS)  
**Accessibility**: WCAG 2.1 AA baseline

---

## Overview

This document contains all actionable tasks required to implement the user authentication feature for the Angular 21 application with comprehensive UI/UX refinement. Key enhancements include:

- ✅ Centered, responsive login form (viewport height/width centered)
- ✅ Auth card container with constrained width (`w-full sm:w-96`)
- ✅ Mobile-first responsive design using TailwindCSS breakpoints
- ✅ Root app shell with minimal navbar showing user email + logout
- ✅ Removed Angular starter boilerplate from root and login pages
- ✅ WCAG 2.1 AA accessibility (keyboard navigation, ARIA labels, focus indicators, live regions)
- ✅ In-memory session only (no localStorage/sessionStorage persistence)

Tasks are organized by implementation phase and user story, with clear dependencies and file paths.

**Total Tasks**: 85  
**Phase Breakdown**: Setup (12) + Foundational (13) + US1 (11) + US2 (11) + US3 (6) + US4 (6) + Styling & Accessibility (16) + Lint & Quality (10)  
**Estimated Scope**: 2-3 days for full implementation with tests and UI refinement  
**Key Changes**: 
- Added viewport centering and responsive card layout tasks
- Added root app shell redesign (navbar with conditional auth display)
- Added boilerplate removal tasks
- Added WCAG 2.1 AA accessibility tasks (keyboard nav, ARIA, focus, live regions)
- Added TailwindCSS styling tasks (no component CSS)
- All tests updated to reflect UI changes

---

## Phase 1: Setup & Project Initialization with Root App Shell Refinement

*Foundation for all authentication work + remove boilerplate + create auth-aware shell*

### Goal
Initialize feature structure, update root app with minimal navbar shell, remove Angular starter boilerplate, configure lazy-loaded routing.

### Independent Test Criteria
- Feature directory structure exists at `src/app/features/login/`
- Root `app.component` displays auth-aware navbar with title/logo, conditional user email display, logout button
- `<router-outlet>` renders below navbar
- All Angular starter content removed from root and login
- Lazy-loaded route works: navigate to `/login` loads feature without errors
- Navbar responsive on mobile (320px) and desktop (1920px)
- Navbar logout button visible only when authenticated

---

- [x] T001 Remove Angular starter boilerplate from `src/app/app.component.html` (remove default welcome content)
- [x] T002 Remove Angular starter boilerplate from `src/app/app.component.scss` (clear default styles)
- [x] T003 [P] Create feature directory structure: `src/app/features/login/` with subdirectories (pages, components, services, guards, models)
- [x] T004 [P] Create feature route file: `src/app/features/login/login.routes.ts` with `LOGIN_ROUTES` export
- [x] T005 [P] Update `src/app/app.routes.ts`: add lazy-loaded login feature via `loadChildren`
- [x] T006 Update `src/app/app.config.ts` to provide AuthService at root level
- [x] T007 [P] Redesign root app component: update `src/app/app.ts` as standalone with navbar orchestration
- [x] T008 [P] Create navbar HTML structure in `src/app/app.html`: logo/title (left), conditional user email + logout button (right), `<router-outlet>` below
- [x] T009 [P] Apply TailwindCSS to navbar: `flex items-center justify-between px-6 h-14 bg-white border-b border-gray-200`
- [x] T010 [P] Implement conditional rendering: show user email and logout button only when `isAuthenticated$ | async` is true
- [x] T011 [P] Apply responsive navbar styling: buttons have min-h-10 min-w-10; email hidden on mobile (hidden sm:inline)
- [x] T012 Create feature README: `src/app/features/login/README.md` documenting structure, routing, and session strategy
- [x] T013 Verify lazy-loaded feature loads correctly: navigate to `/login` and confirm no app-wide component imports, no boilerplate visible

## Phase 2: Foundational Services, Models & Guards

*Core infrastructure needed by all user stories - IN-MEMORY SESSION ONLY*

### Goal
Implement domain models, authentication service with Angular Signals state management, mock authentication, and route protection guard.

### Independent Test Criteria
- All models exported with correct interfaces
- AuthService manages in-memory session correctly (login/logout/isAuthenticated computed signal)
- MockAuthService validates credentials per spec (RFC 5322 email, 6+ char password)
- AuthGuard redirects unauthenticated users to `/login`
- AuthGuard allows authenticated users to protected routes
- Session clears on page refresh (Signals reset to null)
- All services use Signals (no localStorage calls)

**⚠️ CRITICAL**: All services use **Angular Signals** for state management. **NO localStorage or sessionStorage** calls allowed.

---

- [x] T014 [P] Create user model: `src/app/features/login/models/user.model.ts`
- [x] T015 [P] Create auth-credentials model: `src/app/features/login/models/auth-credentials.model.ts`
- [x] T016 [P] Create auth-response model: `src/app/features/login/models/auth-response.model.ts`
- [x] T017 [P] Create auth-state model: `src/app/features/login/models/auth-state.model.ts`
- [x] T018 Create MockAuthService: `src/app/features/login/services/mock-auth.service.ts` with login validation (RFC 5322 email, 6+ char password) — NO localStorage
- [x] T019 Create MockAuthService unit tests: `src/app/features/login/services/mock-auth.service.spec.ts` (5+ tests)
- [x] T020 Create AuthService: `src/app/features/login/services/auth.service.ts` with BehaviorSubject-based state management (in-memory)
- [x] T021 Implement AuthService state: `isAuthenticated$`, `user$`, `loading$`, `error$` observables from BehaviorSubject
- [x] T022 Implement AuthService.login() method: call MockAuthService, update BehaviorSubject on success/error, no localStorage
- [x] T023 Implement AuthService.logout() method: reset BehaviorSubject to initial state
- [x] T024 Create AuthService unit tests: `src/app/features/login/services/auth.service.spec.ts` (5+ tests including NO-localStorage verification)
- [x] T025 Create AuthGuard: `src/app/features/login/guards/auth.guard.ts` with functional `authGuard` export + class-based guard
- [x] T026 Create AuthGuard unit tests: `src/app/features/login/guards/auth.guard.spec.ts` (3+ tests)

---

## Phase 3: User Story 1 - Valid Credentials Login (Priority: P1) with Centered Responsive UI

**Story Goal**: Users can successfully login with valid email/password, authenticated session maintained in memory, redirected to protected area with UI centered and responsive  
**Independent Test**: Provide valid credentials → redirect to /dashboard with in-memory session active + UI centered and responsive  
**Test Criteria**:
- [ ] Valid credentials result in successful authentication
- [ ] User is redirected to `/dashboard`
- [ ] Authentication state managed via Angular Signals (no localStorage)
- [ ] **Session is cleared on page refresh** → User must re-authenticate
- [ ] **NO localStorage writes or reads**
- [ ] Multiple tabs have independent in-memory sessions
- [ ] Login page is vertically and horizontally centered in viewport
- [ ] Auth card has constrained width: full-width on mobile, fixed 384px (sm:w-96) on sm breakpoint+
- [ ] Form remains fully visible without horizontal scroll on viewports >= 320px
- [ ] Responsive layout works on mobile (320px), tablet (768px), desktop (1024px+)

### Related Requirements
**FR**: FR-001, FR-002, FR-010, FR-011, FR-012, FR-017, FR-018, FR-020, FR-021, FR-022, FR-023, FR-024, UD-001, UD-002, UD-003, UD-004, UD-005, SH-001, SH-002, SH-003, SH-004

---

- [x] T027 [P] [US1] Create login page container: `src/app/features/login/pages/login-page.component.ts` (standalone, orchestrator)
- [x] T028 [P] [US1] Inject AuthService and Router into LoginPageComponent; subscribe to isAuthenticated for redirects
- [x] T029 [P] [US1] Create login form component: `src/app/features/login/components/login-form/login-form.component.ts` (standalone, presentational)
- [x] T030 [P] [US1] Create login form HTML: `src/app/features/login/components/login-form/login-form.component.html` (no component CSS, Tailwind only)
- [x] T031 [US1] Create login page container HTML: `src/app/features/login/pages/login-page.component.html`
- [x] T032 [P] [US1] Apply viewport centering layout to login page: `flex h-screen items-center justify-center bg-gray-50 px-4 sm:px-0`
- [x] T033 [P] [US1] Apply card container styling: `bg-white rounded-lg shadow-sm border border-gray-200 w-full sm:w-96 p-6`
- [x] T034 [P] [US1] Apply responsive utilities: `px-4 sm:px-0` on wrapper and `w-full sm:w-96` for mobile-first sizing
- [x] T035 [US1] Implement form submission handler in LoginFormComponent: calls AuthService.login()
- [x] T036 [US1] Implement successful redirect logic: navigate to `/dashboard` on successful login
- [x] T037 [US1] Implement already-authenticated redirect: redirect to `/dashboard` in ngOnInit if already authenticated
- [ ] T038 [US1] Create LoginPageComponent unit tests (update for new layout)
- [ ] T039 [US1] Create LoginFormComponent unit tests (update for new fields: showPassword, remember-me)

---

## Phase 4: User Story 2 - Form Validation & Error Messages (Priority: P1) with Accessibility

*User feedback: users see validation errors immediately + accessibility support*

**Story Goal**: Users receive clear validation errors, authentication errors, and form feedback with WCAG 2.1 AA accessibility  
**Independent Test**: Invalid email format → shows error with ARIA announcement; wrong password → shows generic error message  
**Test Criteria**:
- [ ] Email validation errors display in real-time (inline below field)
- [ ] Password validation errors display in real-time
- [ ] Authentication error messages display on failed login (above form)
- [ ] Form cannot be submitted until valid
- [ ] Error messages are generic (don't reveal if email exists)
- [ ] Form labels associated with inputs via `for` attribute or ARIA
- [ ] Error messages use ARIA live regions (`role="status"` or `role="alert"`)
- [ ] Keyboard navigation works: Tab through fields, Enter to submit
- [ ] Focus indicators visible on all interactive elements
- [ ] Error messages announced to screen readers within 200ms

### Related Requirements
**FR**: FR-003, FR-004, FR-005, FR-006, FR-008, FR-023, FR-024, FR-027, A-001, A-002, A-003, A-004, A-005, A-008, UD-005, SC-002, SC-005, SC-008, SC-009, SC-010

---

- [x] T040 [P] [US2] Implement Reactive Forms in LoginFormComponent: FormGroup with email and password FormControls
- [x] T041 [P] [US2] Add validators: Validators.email, Validators.minLength(6), Validators.required for both fields
- [x] T042 [US2] Display field-level errors in template: show error message below field if invalid and touched
- [x] T043 [P] [US2] Add error message styling with TailwindCSS: `text-red-600 text-xs mt-1` for inline errors
- [x] T044 [P] [US2] Add form labels with accessibility: `<label for="email">` and `<label for="password">` with proper association
- [x] T045 [US2] Implement authentication error display: show server-side error above form with ARIA live region `role="alert"`
- [x] T046 [P] [US2] Create live region for error announcements: `<div role="alert" aria-live="polite" aria-atomic="true">`
- [x] T047 [US2] Implement loading state: inputs have `[disabled]="isLoading"`, button shows spinner
- [x] T048 [P] [US2] Apply button disabled state: `disabled:bg-gray-300 disabled:cursor-not-allowed`
- [x] T049 [P] [US2] Add "Remember me" checkbox to form (UI-only, non-functional)
- [x] T050 [P] [US2] Add focus indicators: `focus:outline-none focus:ring-2 focus:ring-blue-500` on all interactive elements
- [ ] T051 [US2] Update LoginFormComponent tests: add 7+ tests for validation scenarios (invalid email, empty fields, password too short, error display, keyboard nav, ARIA attributes)
- [ ] T052 [US2] Create form validation unit tests: verify validators, error messages, button disabled state, Signals updates
- [ ] T053 [US2] Create accessibility tests: verify ARIA attributes, live region functionality, keyboard navigation (Tab through fields, Enter to submit)

---

## Phase 5: User Story 3 - Logout Functionality (Priority: P2)

**Story Goal**: Users can securely log out, session cleared from memory, redirected to login page  
**Independent Test**: Click logout → redirected to /login; in-memory session cleared; no localStorage calls  
**Test Criteria**:
- [ ] Logout button clears in-memory authentication state (Signals reset)
- [ ] User is redirected to `/login` after logout
- [ ] User cannot access protected routes after logout
- [ ] Multiple logout attempts handled gracefully
- [ ] **NO localStorage.removeItem() calls**
- [ ] Logout button visible only when authenticated in navbar

### Related Requirements
**FR**: FR-015, FR-016, SH-001, SH-004

---

- [x] T054 [US3] Implement AuthService.logout() method: resets BehaviorSubject to initial state
- [x] T055 [P] [US3] Implement logout button click handler in app.ts: call AuthService.logout() and navigate to `/login`
- [x] T056 [P] [US3] Apply button styling to logout: hover/focus states, min-h-10 min-w-10 (44px)
- [ ] T057 [US3] Create navbar logout tests: verify button visibility based on isAuthenticated Signal, click handler, redirect behavior
- [ ] T058 [US3] Update AuthService unit tests: verify logout resets all Signals (currentUser, error, loading)
- [ ] T059 [US3] Test logout prevents access to protected routes: verify AuthGuard redirects to /login after logout

---

## Phase 6: User Story 4 - Route Protection (Priority: P2)

**Story Goal**: Unauthenticated users cannot access protected routes, automatically redirected to login page  
**Independent Test**: Unauthenticated user navigates to `/dashboard` → immediately redirected to `/login`  
**Test Criteria**:
- [ ] AuthGuard on protected routes works correctly
- [ ] Unauthenticated navigation to `/dashboard` immediately redirects to `/login`
- [ ] No protected content leaks before redirect
- [ ] Authenticated users can navigate protected routes
- [ ] Route resolution completes before component renders

### Related Requirements
**FR**: FR-013, FR-014, FR-018

---

- [x] T060 [US4] Verify AuthGuard checking isTokenValid() (in-memory, not localStorage)
- [x] T061 [US4] Apply `authGuard` (functional) to `/dashboard` route in app.routes.ts
- [x] T062 [US4] Create placeholder DashboardComponent at `src/app/features/dashboard/dashboard.component.ts`
- [ ] T063 [US4] Create router tests: verify route protection and redirect behavior for unauthenticated users
- [ ] T064 [US4] Update AuthGuard tests: verify all protection scenarios (allow authenticated, redirect unauthenticated, already logged in accessing /login)
- [ ] T065 [US4] Test lazy-loaded route protection: verify guard intercepts before component loads

---

---

## Phase 7: Styling, Accessibility & Polish with Responsive Refinement

*Ensure TailwindCSS implementation, WCAG 2.1 AA compliance, responsive on all viewports, remove component CSS*

### Goal
Complete all TailwindCSS styling (no component CSS), ensure WCAG 2.1 AA accessibility, test responsive design, polish all UI elements.

### Independent Test Criteria
- All components use TailwindCSS utilities only (no component-scoped CSS)
- Keyboard-only navigation works (Tab, Enter, Escape)
- Focus indicators visible on all interactive elements
- Touch targets are 44x44px minimum on mobile
- Screen readers announce all form fields and errors
- Login page centered and fully visible on all viewports (320px to 2560px+)
- Form responsive: full-width on mobile, fixed width on sm breakpoint+
- All colors meet WCAG AA contrast requirements (4.5:1 for normal text)
- Password visibility toggle works (show/hide without losing context)
- Card layout maintains readability and usability on all viewports

### Related Requirements
**FR**: FR-020, FR-021, FR-022, FR-023, FR-024, FR-025, FR-026, FR-027, UD-001, UD-002, UD-003, UD-004, UD-005, A-001, A-002, A-003, A-004, A-005, A-006, A-007, A-008, SH-001, SH-002, SH-003, SC-008, SC-009, SC-010

---

- [x] T066 [P] Verify all components use TailwindCSS utilities: removed styleUrls from LoginPageComponent and LoginFormComponent
- [x] T067 [P] Apply global TailwindCSS resets: `src/styles.scss` minimal
- [x] T068 [P] Focus indicators on all interactive elements: `focus:outline-none focus:ring-2 focus:ring-blue-500`
- [x] T069 [P] Touch targets: submit button `min-h-10`, logout button `min-h-10 min-w-10`
- [x] T070 [P] Password show/hide toggle implemented with SVG eye icon, `showPassword` property, `togglePasswordVisibility()`
- [ ] T071 [P] Test viewport centering: verify login page centered on 320px (mobile), 375px (mobile-lg), 768px (tablet), 1024px (desktop), 1920px (desktop-lg), 2560px (ultra-wide)
- [ ] T072 [P] Test responsive card width: verify `w-full` on mobile, `sm:w-96` (384px) on sm breakpoint and larger, no horizontal scroll >= 320px
- [ ] T073 [P] Verify color contrast: use Contrast Ratio tool to verify all text colors meet WCAG AA minimum (14:1 for regular, 4.5:1 for large text)
- [ ] T074 [P] Create keyboard navigation test: Tab through all form fields, verify order (email → password → remember me → submit), Enter to submit, no focus trapping
- [ ] T075 [P] Create screen reader test: verify all labels announced, error messages announced within 200ms, form structure clear
- [ ] T076 [P] Create touch target size test: verify buttons and inputs meet 44x44px minimum on mobile devices
- [ ] T077 [P] Test error message live regions: verify screen reader announces errors and success messages via ARIA live regions
- [ ] T078 Add password visibility toggle test: verify toggle works, doesn't lose focus, maintains form state and values
- [ ] T079 Verify navbar responsive: ensure navbar items (logo, email, logout) don't overlap on mobile, responsive layout works
- [ ] T080 Test form spacing and typography: verify padding, margins, line-height consistent with TailwindCSS design system
- [ ] T081 Verify button hover/active states: ensure visual feedback on all buttons (bg color, text color, shadow changes)

---

## Phase 8: Lint, Quality Gates & Final Review

*Ensure strict TypeScript, template, and linting compliance; final validation against constitution*

### Goal
Ensure strict TypeScript and Angular template strictness, linting passes with zero errors, all tests passing, constitution gates validated.

### Independent Test Criteria
- TypeScript strict mode enabled; no `any` types or unsafe casts
- Angular template strictness enabled; all template variables typed
- Linting passes with zero errors (ESLint)
- All required unit tests present and passing (20+ tests)
- Constitution gates validated (Angular 21 standalone, feature-based, lazy-loaded, Tailwind, testing)
- No console errors in browser DevTools
- No dead code or unused imports

---

- [ ] T082 [P] Run TypeScript strict mode: `ng build --strict` succeeds with no errors
- [ ] T083 [P] Enable Angular template strictness: verify angular.json has `"strictTemplates": true` enabled
- [ ] T084 [P] Run ESLint: `npm run lint` and fix all errors (zero errors required before merge)
- [ ] T085 [P] Run unit tests: `npm run test` and verify all 20+ tests passing
- [ ] T086 [P] Check for unused imports: grep/IDE to remove dead code, unused variables, commented-out code
- [ ] T087 Validate constitution compliance: verify all gates (Angular 21 standalone, feature-based, lazy-loaded, TailwindCSS primary, 20+ tests, zero lint errors)
- [ ] T088 [P] Create or update feature README: document how to run tests, navigate to feature, validate behavior, in-memory session strategy
- [ ] T089 [P] Final code review: verify all requirements met (spec, plan, UI refinement tasks), no shortcuts taken, code quality high, accessibility complete
- [ ] T090 [P] Commit all changes: `git add . && git commit -m "[Feature] User Authentication with UI/UX Refinement - Centered Responsive Design, WCAG 2.1 AA Accessibility, In-Memory Session"`

---

## Dependency Graph & Parallel Execution

### Phase Dependencies (Sequential)
- **Phase 1** (Setup & Shell) → Blocking all phases; must complete first
- **Phase 2** (Models & Services) → Depends on Phase 1; must complete before user stories
- **Phase 3** (US1 Login) → Depends on Phase 2; can start after T020 (AuthService)
- **Phase 4** (US2 Validation) → Depends on Phase 3 foundation; can run parallel to Phase 3 after T020
- **Phase 5** (US3 Logout) → Depends on AuthService; independent of US1/US2 implementation
- **Phase 6** (US4 Routes) → Depends on Phase 2 (guards); independent of US1-US3
- **Phase 7** (Styling & Accessibility) → Independent; can run parallel with Phases 3-6
- **Phase 8** (Lint & Quality) → Blocking final merge; must complete after all phases

### Parallel Execution Opportunities

**After Phase 1 Complete (T001-T013)**:
- T014-T017: Models (all independent)
- T018-T024: MockAuthService + AuthService (can overlap)
- T025-T026: AuthGuard (independent)

**After Phase 2 Complete (T014-T026)**:
- **Wave A**: T027-T039 (US1 Login) — form component, page component, tests
- **Wave B**: T040-T053 (US2 Validation) — validators, accessibility, tests
- **Wave C**: T054-T059 (US3 Logout) — logout implementation and tests
- **Wave D**: T060-T065 (US4 Routes) — guard application and tests
- **Wave E**: T066-T081 (Styling & Accessibility) — can run parallel with Waves A-D

**Phase 8 (Lint & Quality)** → Sequential after all implementation complete

### Suggested 2-Day Execution Plan

**Day 1 Morning** (Waves A+B, parallel execution):
```
Developer 1: Phase 1 (T001-T013) + Phase 2 (T014-T026)
Developer 2: Waiting for Phase 1/2 completion
```

**Day 1 Afternoon** (Parallel Waves):
```
Developer 1: T027-T039 (US1 Login)
Developer 2: T040-T053 (US2 Validation)
Both: T066-T081 (Styling/Accessibility) in parallel
```

**Day 2 Morning** (Parallel Waves):
```
Developer 1: T054-T059 (US3 Logout)
Developer 2: T060-T065 (US4 Routes)
Both: Continue T066-T081 (Styling/Accessibility)
```

**Day 2 Afternoon** (Quality):
```
Both: T082-T090 (Lint, tests, final review, commit)
```

---

## MVP Scope (Minimal Viable Product)

**Recommended MVP**: Phase 1 + Phase 2 + Phase 3 + Phase 6 (Setup, Services, US1 Login, US4 Routes)

**Tasks for MVP**: T001-T039 + T060-T065

**Why**:
- US1 provides working login with centered responsive UI
- Routes protected immediately with US4
- Forms are basic but functional
- Tests cover critical paths
- Accessibility included from start

**MVP Delivery Time**: ~1.5 days (with parallel execution)

**Post-MVP Additions**: Phase 4 (US2 validation), Phase 5 (US3 logout), additional polish

---

## File Checklist

### Feature Root
- [ ] `src/app/features/login/login.routes.ts`
- [ ] `src/app/features/login/README.md`

### Models (Phase 2)
- [ ] `src/app/features/login/models/user.model.ts`
- [ ] `src/app/features/login/models/auth-credentials.model.ts`
- [ ] `src/app/features/login/models/auth-response.model.ts`
- [ ] `src/app/features/login/models/auth-state.model.ts`

### Services (Phase 2)
- [ ] `src/app/features/login/services/mock-auth.service.ts`
- [ ] `src/app/features/login/services/mock-auth.service.spec.ts`
- [ ] `src/app/features/login/services/auth.service.ts`
- [ ] `src/app/features/login/services/auth.service.spec.ts`

### Guards (Phase 2)
- [ ] `src/app/features/login/guards/auth.guard.ts`
- [ ] `src/app/features/login/guards/auth.guard.spec.ts`

### Components (Phase 3-4)
- [ ] `src/app/features/login/components/login-form/login-form.component.ts`
- [ ] `src/app/features/login/components/login-form/login-form.component.html`
- [ ] `src/app/features/login/components/login-form/login-form.component.spec.ts`
- [ ] ~~`src/app/features/login/components/login-form/login-form.component.scss`~~ (TailwindCSS only, no component CSS)

### Pages (Phase 3)
- [ ] `src/app/features/login/pages/login-page.component.ts`
- [ ] `src/app/features/login/pages/login-page.component.html`
- [ ] `src/app/features/login/pages/login-page.component.spec.ts`
- [ ] ~~`src/app/features/login/pages/login-page.component.scss`~~ (TailwindCSS only, no component CSS)

### Root App Shell (Phase 1)
- [ ] `src/app/app.component.ts` (updated with auth-aware navbar)
- [ ] `src/app/app.component.html` (updated with navbar template and router-outlet)
- [ ] ~~`src/app/app.component.scss`~~ (TailwindCSS only, or empty for utilities)
- [ ] `src/app/app.routes.ts` (updated with login lazy-loaded route)
- [ ] `src/app/app.config.ts` (updated with AuthService provider)

### Testing
- [ ] Unit tests cover all 5 test suites (AuthService, MockAuthService, AuthGuard, LoginFormComponent, LoginPageComponent)
- [ ] 20+ individual test cases across all suites
- [ ] Accessibility tests cover keyboard navigation, ARIA, live regions

---

## Success Criteria Per Component

### UI/UX Success Criteria
✅ Login page is centered horizontally and vertically in viewport  
✅ Auth card has `w-full` on mobile, `sm:w-96` on sm breakpoint+  
✅ No horizontal scroll on viewports >= 320px  
✅ Responsive layout works on mobile (320px), tablet (768px), desktop (1024px+)  
✅ Form labels visible and associated with inputs  
✅ Error messages displayed inline and in live regions  
✅ Loading state shows during authentication  
✅ Password toggle shows/hides password without losing context  
✅ All buttons have `min-h-10 min-w-10` (44x44px minimum)  
✅ All inputs have visible focus indicators (`focus:ring-2 focus:ring-blue-500`)  
✅ Card shadow and border styling consistent  
✅ Navbar displays conditionally (email + logout when authenticated)  
✅ Already-authenticated users redirect from `/login` to dashboard/protected area  

### Accessibility Success Criteria
✅ Email and password inputs have associated labels  
✅ Form structure semantic (fieldset optional, legend for groups)  
✅ Error messages in ARIA live regions (`role="alert"` or `role="status"`)  
✅ Tab order correct: email → password → remember me → submit button  
✅ Enter key submits form, Escape cancels  
✅ Focus indicators visible (ring outline on all interactive elements)  
✅ Keyboard-only navigation works start-to-finish  
✅ Error announcements within 200ms  
✅ Screen reader announces all form states (loading, success, error)  
✅ WCAG AA color contrast (4.5:1 normal, 3:1 large text)  
✅ No focus trapping; Tab loops correctly  

### In-Memory Session Success Criteria
✅ NO localStorage.getItem/setItem/removeItem calls anywhere  
✅ Authentication state managed via Angular Signals  
✅ Page refresh clears session; user redirected to /login  
✅ Multiple tabs have independent sessions  
✅ Logout clears in-memory state immediately  
✅ AuthGuard checks Signals (not localStorage) for protection  

### Code Quality Success Criteria
✅ TypeScript strict mode passes (`ng build --strict`)  
✅ Angular template strictness enabled and passes  
✅ ESLint: zero errors (`npm run lint`)  
✅ Unit tests: all passing (`npm run test`)  
✅ No dead code, unused imports, or commented-out code  
✅ Components are standalone (Angular 21)  
✅ Feature lazy-loaded via `loadChildren`  
✅ All styling via TailwindCSS utilities (no component CSS)  
✅ Code documented with clear comments where needed  
✅ Feature README complete with setup and session strategy  

---

## Verification Checklist

### Feature Structure
- [ ] Feature directory exists: `src/app/features/login/`
- [ ] All subdirectories present: pages/, components/, services/, guards/, models/
- [ ] Feature routable and lazy-loaded
- [ ] README.md documents feature structure and session strategy

### Functionality
- [ ] User can navigate to `/login` and see centered form
- [ ] Form submission with valid credentials logs user in
- [ ] Invalid credentials show error message
- [ ] Unauthenticated users cannot access protected routes
- [ ] Authenticated users see `/dashboard` or protected area
- [ ] Logout button visible in navbar when authenticated
- [ ] Clicking logout clears session and redirects to `/login`
- [ ] Page refresh clears session
- [ ] Two browser tabs have independent sessions

### Styling & Responsiveness
- [ ] Login page centered at all viewport sizes
- [ ] Card width responsive: `w-full` mobile, `sm:w-96` desktop
- [ ] Form fully visible without horizontal scroll on 320px viewport
- [ ] Navbar layout doesn't break on mobile
- [ ] All buttons/inputs have 44x44px minimum size
- [ ] Focus indicators visible on all interactive elements
- [ ] Button hover/active states visible

### Accessibility
- [ ] Tab navigation works through form (email → password → remember me → submit)
- [ ] Enter submits form, Escape cancels
- [ ] All form labels present and associated
- [ ] Error messages announced via live regions
- [ ] Screen reader announces login state, errors, success
- [ ] All text meets WCAG AA color contrast (4.5:1)
- [ ] No focus trapping

### Code Quality
- [ ] TypeScript strict mode passes
- [ ] Template strictness enabled
- [ ] ESLint: zero errors
- [ ] All unit tests passing (20+ tests)
- [ ] No localStorage references
- [ ] No console errors in DevTools
- [ ] No dead code

---

**Status**: ✅ Tasks ready for implementation

**Next Step**: Begin Phase 1 (Setup & Shell Redesign) starting with T001 (remove boilerplate from root app component). Follow parallel execution guide above for optimal delivery timeline.

