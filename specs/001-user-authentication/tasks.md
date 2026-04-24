# Implementation Tasks: User Authentication

**Feature**: User Authentication  
**Branch**: `001-user-authentication`  
**Date**: 2026-04-24 (Updated)  
**Base Spec**: [spec.md](spec.md) | [plan.md](plan.md) | [data-model.md](data-model.md)  
**Session Strategy**: ✅ **In-Memory Only** (No localStorage/sessionStorage persistence)

---

## Overview

This document contains all actionable tasks required to implement the user authentication feature for the Angular application using **in-memory session storage only**. Session state is cleared on page refresh - user must re-authenticate.

Tasks are organized by implementation phase and user story, with clear dependencies and file paths.

**Total Tasks**: 59  
**Phase Breakdown**: Setup (5) + Foundational (7) + US1 (9) + US2 (8) + US3 (6) + US4 (6) + Refactoring (2) + Polish (16)  
**Estimated Scope**: ~2-3 days for full implementation with tests  
**Key Change**: Removed all localStorage persistence; added in-memory state management with BehaviorSubject

---

## Phase 1: Setup & Project Initialization

*Foundation for all authentication work*

- [ ] T001 Create feature directory structure at `src/app/features/login/`
- [ ] T002 Create subdirectories: pages/, components/, services/, guards/, models/
- [ ] T003 Create `src/app/features/login/login.routes.ts` with lazy-loaded login page route
- [ ] T004 Update `src/app/app.routes.ts` to include lazy-loaded `/login` route using loadComponent
- [ ] T005 Create `src/app/features/login/README.md` with feature documentation

---

## Phase 2: Foundational Services & Models

*Core infrastructure needed by all user stories - IN-MEMORY SESSION ONLY*

**⚠️ CRITICAL**: All services use **RxJS BehaviorSubject** for state management. **NO localStorage or sessionStorage** calls allowed.

- [ ] T006 Create `src/app/features/login/models/auth-credentials.model.ts` with interface
- [ ] T007 Create `src/app/features/login/models/auth-response.model.ts` with interface
- [ ] T008 Create `src/app/features/login/models/user.model.ts` with interface
- [ ] T009 Create `src/app/features/login/models/auth-state.model.ts` with interface
- [ ] T010 [P] Create `src/app/features/login/services/mock-auth.service.ts` with credentials validation (NO localStorage)
- [ ] T011 [P] Create `src/app/features/login/services/auth.service.ts` with in-memory BehaviorSubject state management (NO localStorage initialization or persistence)
- [ ] T012 [P] Create `src/app/features/login/guards/auth.guard.ts` for route protection checking in-memory state

---

## Phase 3: User Story 1 - Valid Credentials Login (Priority: P1) (in-memory session)*

**Story Goal**: Users can successfully login with valid email/password and access protected area  
**Independent Test**: Provide valid credentials → redirect to /dashboard with in-memory session active  
**Test Criteria**:
- [ ] Valid credentials result in successful authentication
- [ ] User is redirected to `/dashboard`
- [ ] Authentication state is stored in memory (BehaviorSubject)
- [ ] **Session is cleared on page refresh** → User must re-authenticate
- [ ] **NO localStorage writes or reads**
- [ ] Multiple tabs have independent in-memory sessions
- [ ] Token exists only in memory, not in browser storage

### Implementation Tasks

- [ ] T013 [US1] Create `src/app/features/login/components/login-form/login-form.component.ts` (standalone)
- [ ] T014 [US1] Create `src/app/features/login/components/login-form/login-form.component.html` with Reactive Form
- [ ] T015 [US1] Create `src/app/features/login/components/login-form/login-form.component.scss` with styling
- [ ] T016 [US1] Create `src/app/features/login/pages/login-page.component.ts` (standalone, contains login form, manages authentication flow with observables)
- [ ] T017 [US1] Create `src/app/features/login/pages/login-page.component.html` and `login-page.component.scss`
- [ ] T018 [US1] Update login routes in `src/app/features/login/login.routes.ts` with path configuration
- [ ] T019 [US1] Create `src/app/features/login/services/auth.service.spec.ts` testing login with valid credentials and IN-MEMORY state
- [ ] T020 [US1] Create `src/app/features/login/components/login-form/login-form.component.spec.ts` testing form submission and redirect
- [ ] T021 [US1] Create `src/app/features/login/pages/login-page.component.spec.ts` testing navigation on success

---

## Phase 4: User Story 2 - Form Validation & Error Messages (Priority: P1)

*User feedback: users see validation errors immediately*

**Story Goal**: Users receive clear validation errors and authentication error messages  
**Independent Test**: Invalid email format → shows error; wrong password → shows error message  
**Test Criteria**:
- [ ] Email validation errors display in real-time
- [ ] Password validation errors display in real-time
- [ ] Authentication error messages display on failed login
- [ ] Form cannot be submitted until valid
- [ ] Error messages are generic (don't reveal if email exists)

### Implementation Tasks

- [ ] T022 [US2] Implement email and password validators in LoginFormComponent with Reactive Forms
- [ ] T023 [US2] Implement form control error message display in login-form component template
- [ ] T024 [US2] Create error message display above submit button for authentication errors
- [ ] T025 [US2] Implement real-time validation feedback in LoginFormComponent (visual indicators)
- [ ] T026 [US2] Verify MockAuthService returns appropriate error messages with generic text
- [ ] T027 [US2] Update AuthService to handle error responses and update error$ observable
- [ ] T028 [US2] Create/Update `src/app/features/login/components/login-form/login-form.component.spec.ts` testing validation errors and IN-MEMORY state
- [ ] T029 [US2] Create/Update `src/app/features/login/services/mock-auth.service.spec.ts` testing validation rules (NO localStorage)

---

## Phase 5: User Story 3 - Logout Functionality (Priority: P2)

**Story Goal**: Users can logout and return to login page; session cleared from memory  
**Independent Test**: Click logout → redirected to /login; in-memory session cleared  
**Test Criteria**:
- [ ] Logout button clears in-memory authentication state
- [ ] User is redirected to `/login` after logout
- [ ] User cannot access protected routes after logout
- [ ] Multiple logout attempts handled gracefully
- [ ] **NO localStorage.removeItem() calls**

### Implementation Tasks

- [ ] T030 [US3] Implement AuthService.logout() method that clears BehaviorSubject state (NO localStorage)
- [ ] T031 [US3] Add logout button to dashboard or header component (coordinates with other features)
- [ ] T032 [US3] Implement logout() navigation in dashboard that calls AuthService.logout()
- [ ] T033 [US3] Update AuthService to emit isAuthenticated = false on logout
- [ ] T034 [US3] Create/Update `src/app/features/login/services/auth.service.spec.ts` testing logout clears in-memory state
- [ ] T035 [US3] Create integration test verifying full logout flow without localStorage

---

## Phase 6: User Story 4 - Route Protection (Priority: P2)

*Security: unauthenticated users cannot access protected routes (in-memory validation)*

**Story Goal**: Protected routes redirect unauthenticated users to login page  
**Independent Test**: Navigate to protected route without in-memory session → redirected to /login  
**Test Criteria**:
- [ ] AuthGuard prevents navigation without valid in-memory token
- [ ] AuthGuard redirects unauthenticated users to `/login`
- [ ] AuthGuard allows navigation with valid in-memory token
- [ ] Protected route content not revealed before redirect
- [ ] No localStorage dependency for authentication check

### Implementation Tasks

- [ ] T036 [US4] Verify AuthGuard.canActivate() method checking in-memory token validity (NO localStorage)
- [ ] T037 [US4] Verify AuthGuard redirect to `/login` when token invalid
- [ ] T038 [US4] Update `src/app/app.routes.ts` to add AuthGuard to dashboard route
- [ ] T039 [US4] Update `src/app/app.routes.ts` to add AuthGuard to other protected feature routes
- [ ] T040 [US4] Create/Update `src/app/features/login/guards/auth.guard.spec.ts` testing guard with valid in-memory token
- [ ] T041 [US4] Create/Update `src/app/features/login/guards/auth.guard.spec.ts` testing guard without token (redirect, NO localStorage check)

---

## Phase 6.5: Refactoring - Remove localStorage (T042-T043)

*Update existing implementation to remove all localStorage references*

**Critical**: Ensure all services, components, and tests use in-memory BehaviorSubject only

- [ ] T042 [P] [Refactor] Update `src/app/features/login/services/auth.service.ts` to remove ALL localStorage calls:
  - Remove `localStorage.getItem('auth_token')` from constructor/initialization
  - Remove `localStorage.setItem()` from login() method
  - Remove `localStorage.removeItem()` from logout() method
  - Remove try-catch error handling around localStorage
  - Verify initializeAuthState() starts with empty/unauthenticated state
  - Keep BehaviorSubject as sole source of truth
  - Add comment: "// In-memory session only - NO localStorage persistence"

- [ ] T043 [P] [Refactor] Update all test files to verify NO localStorage usage:
  - `src/app/features/login/services/auth.service.spec.ts`: Add tests verifying NO localStorage calls
  - `src/app/features/login/services/mock-auth.service.spec.ts`: Verify NO localStorage dependency
  - `src/app/features/login/components/login-form/login-form.component.spec.ts`: Verify form works without localStorage
  - `src/app/features/login/pages/login-page.component.spec.ts`: Verify page works without localStorage
  - `src/app/features/login/guards/auth.guard.spec.ts`: Verify guard checks in-memory state, not localStorage

---

## Phase 7: Polish & Cross-Cutting Concerns (T044-T051)

*Quality assurance, documentation, and in-memory validation*

- [ ] T044 Verify all files pass linting (no lint errors, strict TypeScript)
- [ ] T045 Verify all unit tests pass with 90%+ required coverage on auth code
- [ ] T046 Verify NO console errors or warnings in browser DevTools
- [ ] T047 Test full login flow end-to-end: login (in-memory) → dashboard → logout → redirected to login
- [ ] T048 **TEST SESSION CLEAR ON PAGE REFRESH**: Verify page refresh clears in-memory session and redirects to /login
- [ ] T049 **TEST MULTI-TAB INDEPENDENCE**: Open two tabs, login in Tab A, verify Tab B is still unauthenticated
- [ ] T050 Verify already-authenticated users NOT redirected from `/login` page (while session active)
- [ ] T051 Document in-memory session behavior in `src/app/features/login/README.md`:
  - Session stored: In-memory only (RxJS BehaviorSubject)
  - Session persistence: None
  - Page refresh: Session cleared, user logged out, redirected to /login
  - Multi-tab behavior: Independent sessions per tab
  - Update architecture documentation
  - Add note: "For production, replace with persistent API-backed session"

---

## Previous Phase 7 Tasks (Renumbered for reference)

Tasks originally labeled T042-T051 are now incorporated into refactoring and final polish:

- [ ] T052 [P] Style login page with TailwindCSS (responsive, mobile-first design)
- [ ] T053 [P] Add accessibility attributes to form inputs (labels, ARIA)
- [ ] T054 Update project root README.md with authentication setup instructions (in-memory session note)
- [ ] T055 Verify zero localStorage references in entire login feature (grep/search for 'localStorage')
- [ ] T056 Performance test: Verify form validation responds < 500ms (in-memory operations)
- [ ] T057 Performance test: Verify login completes < 30 seconds (no network calls, all in-memory)
- [ ] T058 Security verification: Verify no sensitive data in URL parameters or console logs
- [ ] T059 Final merge checklist: All acceptance criteria met, docs complete, ready for code review

---

## Dependencies & Execution Order

**Critical Path** (sequential, phase-by-phase):
1. Phase 1: Setup (T001-T005) — Must complete first
2. Phase 2: Foundational (T006-T012) — Must complete before user story phases
3. Phase 3: US1 Login (T013-T021) — Parallel execution possible within phase
4. Phase 4: US2 Validation (T022-T029) — Depends on auth service and mock service
5. Phase 5: US3 Logout (T030-T035) — Depends on login flow
6. Phase 6: US4 Routes (T036-T041) — Depends on all services and components
7. Phase 6.5: Refactoring (T042-T043) — Update existing code to remove localStorage
8. Phase 7: Polish (T044-T051+) — Final quality & in-memory validation

**Parallel Opportunities**:
- Within Phase 2: T006-T009 (models), T010 (MockAuthService), T011 (AuthService) — can run in parallel
- Within Phase 3: T013-T018 (components and routing) — can run in parallel after service setup
- Within Phase 6: T036-T041 can run in parallel
- Refactoring Phase (T042-T043): Can run parallel to original implementation after services exist

**Critical Blocker**:
- ⚠️ **REFACTORING MUST COMPLETE (T042-T043)** before Phase 7 tests, to ensure NO localStorage calls remain
- In-memory session validation tests (T048-T049) depend on localStorage removal refactoring

---

## Dependency Graph

### Task Dependencies

```
T001-T005 (Setup) ──→ All other tasks depend on this
    ├────→ T006-T009 (Models)
    │      └──→ T010-T012 (Services & Guards)
    │         └──→ T013-T021 (US1 Login)
    │             ├──→ T022-T029 (US2 Validation)
    │             ├──→ T030-T035 (US3 Logout)
    │             ├──→ T036-T041 (US4 Route Guard)
    │             └──→ T042-T051 (Polish)
```

### User Story Completion Order

1. **US1 (P1)** - Valid Credentials Login → T013-T021
2. **US2 (P1)** - Form Validation → T022-T029 (depends on US1)
3. **US3 (P2)** - Logout → T030-T035 (depends on US1)
4. **US4 (P2)** - Route Protection → T036-T041 (depends on US1)

---

## Parallel Execution Examples

### After Setup (T001-T005) Complete

Can execute in parallel:
- **Model Tasks (T006-T009)**: All independent, no order required
- **Service Tasks (T010-T012)**: Can run in parallel after models done

```
T006-T009 (Models created)
    ├─ T010 (MockAuthService) 
    ├─ T011 (AuthService)
    └─ T012 (AuthGuard)
```

### After Foundational Tasks (T010-T012) Complete

Can execute in parallel by user story:
- **US1 Tasks (T013-T021)**: Components + tests (no cross-dependencies)
- **US2 Tasks (T022-T029)**: Builds on US1, but can start after auth methods defined

```
T010 & T011 (Services ready)
    ├─ T013-T021 (US1: Login)
    ├─ T022-T029 (US2: Validation - after T011)
    ├─ T030-T035 (US3: Logout - after T011)
    └─ T036-T041 (US4: Guards - after T012)
```

### Suggested Parallel Execution Plan

**Wave 1** (Models & Core Services):
```
Task Group: T006-T012
Duration: ~1-2 hours
Parallel: Yes (all independent after setup)
```

**Wave 2** (US1 & US2 simultaneously):
```
Task Group 1: T013-T021 (US1 components & tests)
Task Group 2: T022-T029 (US2 validation & tests)
Duration: ~2-3 hours each (can overlap)
Parallel: Yes (different files)
Blocking: Both need T010-T011 complete
```

**Wave 3** (US3 & US4 simultaneously):
```
Task Group 1: T030-T035 (US3 logout)
Task Group 2: T036-T041 (US4 guard)
Duration: ~1-2 hours each
Parallel: Yes (independent from each other)
Blocking: Need T011 & T012 complete
```

**Wave 4** (Polish):
```
Task Group: T042-T051
Duration: ~1-2 hours
Sequential: Mostly (depends on prior tasks)
```

---

## MVP Scope (Minimal Viable Product)

**Recommended MVP**: User Story 1 + User Story 2 + User Story 4 (Core + Validation + Guards)

**Tasks for MVP**: T001-T029 + T036-T041 + T048

**Why**: 
- US1 provides working login
- US2 ensures good UX with validation feedback
- US4 ensures routes are protected
- Logout (US3) is nice-to-have but not blocking

**MVP Delivery Time**: ~1.5-2 days

**Post-MVP Additions**: US3 (logout), additional styling, accessibility, documentation

---

## Implementation Strategy

### Recommended Approach

1. **Sequential Setup** (T001-T005)
   - Create directories and initial files
   - Establish routing configuration

2. **Parallel Models & Services** (T006-T012)
   - Create all models concurrently
   - Implement services in parallel

3. **Parallel US1 & US2** (T013-T029)
   - Implement components for login form
   - Add validation while components being built
   - Tests written alongside implementation (TDD approach optional)

4. **Parallel US3 & US4** (T030-T041)
   - Logout functionality independent
   - Guard implementation independent

5. **Sequential Polish** (T042-T051)
   - Linting and testing
   - Styling refinement
   - Documentation

### Testing Strategy

**Unit Tests Per Task**:
- T010: MockAuthService tests
- T011: AuthService tests (login, logout, state)
- T012: AuthGuard tests (allow/deny)
- T020: LoginFormComponent tests (validation, submission)
- T021: LoginPageComponent tests (navigation)
- T028: MockAuthService validation tests
- T034: AuthService logout tests
- T040-T041: AuthGuard navigation tests

**Total Test Suites**: 4 main suites (AuthService, MockAuthService, AuthGuard, LoginFormComponent)

---

## Success Criteria Per Task

### Models (T006-T009)
✅ All interfaces exported and typed correctly  
✅ All required properties defined  
✅ No TypeScript errors in strict mode

### Services (T010-T012)
✅ MockAuthService validates email (RFC 5322) and password (6+ chars)  
✅ AuthService manages state via observables  
✅ AuthGuard checks token and redirects  
✅ All services are injectable and testable

### US1: Login (T013-T021)
✅ User can enter email and password  
✅ User sees loading state during submission  
✅ Successful login redirects to /dashboard  
✅ Token stored in localStorage  
✅ Token persists on page refresh

### US2: Validation (T022-T029)
✅ Invalid email format shows error  
✅ Password too short shows error  
✅ Authentication error displays on failed login  
✅ Form submission disabled until valid  
✅ Errors clear when user fixes input

### US3: Logout (T030-T035)
✅ Logout button clears token  
✅ User redirected to /login  
✅ Protected routes inaccessible  
✅ Multiple logouts handled gracefully

### US4: Guard (T036-T041)
✅ Unauthenticated users redirected to /login  
✅ Authenticated users can access protected routes  
✅ Guard works with lazy-loaded routes  
✅ No content revealed before redirect

### Polish (T042-T051)
✅ Zero lint errors  
✅ All tests passing  
✅ Full login-to-logout flow works  
✅ Responsive design on mobile/desktop  
✅ Accessibility attributes present  
✅ Code and architecture documented

---

## File Checklist

### Models
- [ ] `src/app/features/login/models/auth-credentials.model.ts`
- [ ] `src/app/features/login/models/auth-response.model.ts`
- [ ] `src/app/features/login/models/user.model.ts`
- [ ] `src/app/features/login/models/auth-state.model.ts`

### Services
- [ ] `src/app/features/login/services/mock-auth.service.ts`
- [ ] `src/app/features/login/services/mock-auth.service.spec.ts`
- [ ] `src/app/features/login/services/auth.service.ts`
- [ ] `src/app/features/login/services/auth.service.spec.ts`

### Guards
- [ ] `src/app/features/login/guards/auth.guard.ts`
- [ ] `src/app/features/login/guards/auth.guard.spec.ts`

### Components
- [ ] `src/app/features/login/components/login-form/login-form.component.ts`
- [ ] `src/app/features/login/components/login-form/login-form.component.html`
- [ ] `src/app/features/login/components/login-form/login-form.component.scss`
- [ ] `src/app/features/login/components/login-form/login-form.component.spec.ts`

### Pages
- [ ] `src/app/features/login/pages/login-page.component.ts`
- [ ] `src/app/features/login/pages/login-page.component.html`
- [ ] `src/app/features/login/pages/login-page.component.scss`
- [ ] `src/app/features/login/pages/login-page.component.spec.ts`

### Routes
- [ ] `src/app/features/login/login.routes.ts`
- [ ] `src/app/app.routes.ts` (updated)

### Documentation
- [ ] `src/app/features/login/README.md`
- [ ] `README.md` (root, updated with auth info)

---

## Verification Checklist

- [ ] All TypeScript files pass strict type checking
- [ ] All template files use strict null checks
- [ ] All tests pass: `ng test`
- [ ] Linting passes: `ng lint`
- [ ] No console errors or warnings in browser devtools
- [ ] Login page accessible at `/login`
- [ ] Dashboard accessible only when authenticated (with token)
- [ ] Unauthenticated access to `/dashboard` redirects to `/login`
- [ ] Token persists in localStorage after successful login
- [ ] Token removed from localStorage after logout
- [ ] Page refresh maintains authentication state
- [ ] Multiple browser tabs sync authentication state
- [ ] Invalid credentials show error message
- [ ] Form validation shows errors on invalid input
- [ ] Loading state shows during login attempt
- [ ] Responsive design works on mobile (320px), tablet (768px), desktop (1920px)

---

**Status**: ✅ Tasks ready for implementation

**Next Step**: Execute tasks in recommended order following parallel execution plan above.

