# Tasks: User Authentication Feature (Login) with UI/UX Refinements

**Feature**: User Authentication with login, logout, route protection, and UI/UX enhancements
**Location**: `src/app/features/login/`
**Technology Stack**: Angular 21 (standalone-first), Reactive Forms, TailwindCSS, RxJS Signals
**Architecture**: Feature-based lazy-loaded routes, in-memory session (no localStorage), WCAG 2.1 AA accessibility

---

## Phase 1: Setup & Project Initialization

### Goal
Remove Angular starter boilerplate, establish root app shell, create feature directory structure, and configure lazy-loaded routing.

### Independent Test Criteria
- Root app component renders without boilerplate (~50 lines HTML, cleaned of ~300 line starter template)
- Feature directory exists with proper sub-folder structure (pages/, components/, services/, guards/, models/)
- Lazy-loaded route configured and loads LoginPageComponent without errors
- Build passes with no TypeScript errors

### Phase 1 Tasks

- [x] T001 Remove Angular starter boilerplate from `src/app/app.html` (replaced ~300 lines with minimal navbar)
- [x] T002 Remove component CSS file `src/app/app.scss` (TailwindCSS utilities only)
- [x] T003 Create login feature directory structure under `src/app/features/login/` with subdirectories: pages/, components/login-form/, services/, guards/, models/
- [x] T004 Create `src/app/features/login/login.routes.ts` with route definition for LoginPageComponent
- [x] T005 [P] Update `src/app/app.routes.ts` with lazy-loaded route: `{ path: 'login', loadChildren: () => import('./features/login/login.routes').then(m => m.loginRoutes) }`
- [x] T006 [P] Verify `src/app/app.config.ts` provides AuthService with `providedIn: 'root'`
- [x] T007 Redesign `src/app/app.ts` root component with auth-aware navbar orchestrator (inject AuthService, Router, expose `isAuthenticated$` and `user$` observables)
- [x] T008 Create navbar HTML in `src/app/app.html` with header showing app title and conditional user display (email + logout button)
- [x] T009 Apply TailwindCSS to navbar: `flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 h-16`
- [x] T010 Implement conditional authentication rendering: only show user email and logout button when `isAuthenticated$ === true`
- [x] T011 [P] Apply responsive navbar styling: logout button with `min-h-10 min-w-10 px-3 py-2 focus:ring-2 focus:ring-blue-500 hover:bg-blue-700`
- [x] T012 Create `src/app/features/login/README.md` with comprehensive documentation (architecture, session strategy, usage guide, testing, accessibility)
- [x] T013 Verify lazy-loaded feature loads correctly via `npm run build` (no errors)

---

## Phase 2: Foundational Services, Models & Guards

### Goal
Create authentication domain models, core AuthService with in-memory session management, MockAuthService for development, and AuthGuard for route protection.

### Independent Test Criteria
- All 4 domain models defined with correct TypeScript interfaces (User, AuthCredentials, AuthResponse, AuthState)
- AuthService maintains state in-memory only (verified: NO localStorage calls in codebase)
- MockAuthService validates email (RFC 5322 pattern) and password (6+ chars)
- AuthService successfully updates Observables on login/logout
- AuthGuard blocks navigation when token is invalid, allows when valid
- All service unit tests pass (15+ tests total)

### Phase 2 Tasks

- [x] T014 Create `src/app/features/login/models/user.model.ts` with interface: `{ id: string; email: string; loginTime: Date; }`
- [x] T015 Create `src/app/features/login/models/auth-credentials.model.ts` with interface: `{ email: string; password: string; }`
- [x] T016 Create `src/app/features/login/models/auth-response.model.ts` with interface: `{ success: boolean; token?: string; user?: User; message?: string; code?: string; }`
- [x] T017 Create `src/app/features/login/models/auth-state.model.ts` with interface: `{ isAuthenticated: boolean; user: User | null; token: string | null; loading: boolean; error: string | null; }`
- [x] T018 Create `src/app/features/login/services/mock-auth.service.ts` with `authenticate()` method: validate email (RFC 5322 `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), password (6+ chars), generate mock JWT token, support test credentials (user@example.com/password123, test@test.com/test1234)
- [x] T019 Create `src/app/features/login/services/mock-auth.service.spec.ts` with 5+ unit tests: valid email, email with subdomains, invalid email (no @, no domain), empty email, password validation
- [x] T020 Create `src/app/features/login/services/auth.service.ts` with RxJS BehaviorSubject-based state management: private `authSubject`, public observables `isAuthenticated$`, `user$`, `loading$`, `error$`; comment: "⚠️ IN-MEMORY ONLY: NO localStorage persistence. Session cleared on page refresh."
- [x] T021 [P] Implement AuthService state initialization: `initialAuthState = { isAuthenticated: false, user: null, token: null, loading: false, error: null }`
- [x] T022 Implement `AuthService.login(credentials)` method: call MockAuthService.authenticate(), update BehaviorSubject, set loading/error state, verify NO localStorage calls
- [x] T023 Implement `AuthService.logout()` method: clear BehaviorSubject to initial state
- [x] T024 Implement `AuthService.isTokenValid()` method: check if token exists and is not expired
- [x] T025 Create `src/app/features/login/services/auth.service.spec.ts` with 8+ unit tests: service creation, login success, `isAuthenticated$` becomes true, NO localStorage verification (critical: `expect(localStorage.getItem('auth_token')).toBeNull()`), logout clears state, token validity checks
- [x] T026 Create `src/app/features/login/guards/auth.guard.ts` functional guard: `canActivate: CanActivateFn = () => { return this.authService.isTokenValid() ? true : (this.router.navigate(['/login']), false); }`
- [x] T027 Create `src/app/features/login/guards/auth.guard.spec.ts` with 4+ unit tests: token valid → allow, token invalid → deny and redirect, navigate(['/login']) called

---

## Phase 3: US1 - Login with Centered Responsive UI

### Story Goal
User can navigate to /login, view a centered login form with responsive card layout, enter credentials, and upon successful authentication, be redirected to /dashboard. The login page displays as a vertical-centered white card on all viewport sizes.

### Independent Test Criteria
- Login page displays at `/login` route with centered layout (both vertically and horizontally)
- Form card responsive: full-width on mobile with `p-4` padding, fixed `max-w-md` (384px) on desktop and larger
- Login form accepts email and password input with real-time validation error display
- Submit button is full-width and disabled when form is invalid
- On successful login, user is redirected to `/dashboard`
- Authenticated user attempting to access `/login` is redirected to `/dashboard`
- Loading state shows spinner with "Logging in..." message
- All component unit tests pass (15+ tests)

### Phase 3 Tasks

- [x] T028 Create `src/app/features/login/pages/login-page.component.ts` orchestrator component: inject AuthService and Router, expose `loading$` and `error$` observables, redirect to `/dashboard` if already authenticated
- [x] T029 [P] Create `src/app/features/login/pages/login-page.component.html` template with centered layout: `<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">`, inner card container `w-full max-w-md`, conditional loading spinner or `<app-login-form>`
- [x] T030 [P] Apply gradient background: `bg-gradient-to-br from-blue-50 to-indigo-100` for visual appeal
- [x] T031 Apply full viewport centering: `min-h-screen flex items-center justify-center` (vertical + horizontal)
- [x] T032 Create responsive card container: `w-full max-w-md` (100% on mobile, 384px max on desktop), `p-4` mobile padding
- [x] T033 [P] Create loading state spinner in page template: animated spinner with "Logging in..." text inside white card
- [x] T034 Create `src/app/features/login/components/login-form/login-form.component.ts` presentational component: inject AuthService and Router, define ReactiveFormGroup with email/password controls, handle form submission
- [x] T035 Create `src/app/features/login/components/login-form/login-form.component.html` form template with styled white card `bg-white rounded-lg shadow-xl p-8`
- [x] T036 Add form title "Welcome Back" and subtitle "Sign in to your account" with centered text styling
- [x] T037 Create form fields: email input with label, placeholder "you@example.com", password input with label, placeholder "••••••••", both full-width `w-full`
- [x] T038 [P] Add form validation error display: show error message below field when invalid and touched, red border `border-red-500` on invalid input
- [x] T039 [P] Add full-width submit button `w-full` with loading state: "Sign In" or "Signing in..." based on `isLoading`
- [x] T040 Add demo credentials display box: "Email: user@example.com" and "Password: password123" in blue info box below form
- [x] T041 Create `src/app/features/login/components/login-form/login-form.component.scss` as empty file (NO component CSS - TailwindCSS only)
- [x] T042 [P] Create `src/app/features/login/pages/login-page.component.spec.ts` with 6+ unit tests: component creation, redirect authenticated user to /dashboard, display loading state, display login form when not loading, handle navigation
- [x] T043 [P] Create `src/app/features/login/components/login-form/login-form.component.spec.ts` with 8+ unit tests: component creation, form initialization, email validation (required, email format), password validation (required, minlength), submit button enabled/disabled, form submission calls authService.login(), invalid form not submitted

---

## Phase 4: US2 - Form Validation & Accessibility (WCAG 2.1 AA)

### Story Goal
Login form implements comprehensive real-time field validation with clear error messages, full keyboard navigation support, ARIA labels and live regions for screen reader announcements, focus indicators on all interactive elements, and minimum 44×44px touch targets for mobile accessibility.

### Independent Test Criteria
- Email field displays validation error: "Email is required" when empty and touched, "Please enter a valid email" when format invalid
- Password field displays validation error: "Password is required" when empty and touched, "Password must be at least 6 characters" when too short
- All interactive elements focusable via Tab key (form fields, submit button, logout button)
- Form fields show visible focus indicator: `focus:ring-2 focus:ring-indigo-500`
- Logout button meets 44×44px minimum touch target (via `min-h-10 min-w-10`)
- Submit button disabled when form invalid, enabled when valid
- Error announcements announced to screen readers via `aria-live="polite"` regions
- Form labels properly associated with inputs via `for` attribute matching input `id`
- All tests pass and accessibility audit shows no violations (WCAG 2.1 AA Level)

### Phase 4 Tasks

- [ ] T044 [P] Add email validation error messages in form component: "Email is required" (Validators.required), "Please enter a valid email" (Validators.email)
- [ ] T045 [P] Add password validation error messages: "Password is required" (Validators.required), "Password must be at least 6 characters" (Validators.minLength(6))
- [ ] T046 Add `getEmailErrorMessage()` method to LoginFormComponent that returns appropriate error message based on control state
- [ ] T047 Add `getPasswordErrorMessage()` method to LoginFormComponent that returns appropriate error message based on control state
- [ ] T048 [P] Add form label `for` attributes: `<label for="email">Email Address</label>` and `<label for="password">Password</label>`
- [ ] T049 [P] Add input `id` attributes matching label `for`: email input `id="email"`, password input `id="password"`
- [ ] T050 Add ARIA attributes for accessibility: form `role="form"`, error display `role="alert"` or `aria-live="polite"`
- [ ] T051 [P] Add logout button `aria-label="Logout"` for screen reader clarity
- [ ] T052 Add keyboard navigation support: form submission with Enter key, focus visible on all inputs, Tab key navigation working
- [ ] T053 Create `src/app/features/login/components/login-form/login-form.component.spec.ts` accessibility tests: 4+ tests verifying label association, ARIA attributes, focus indicators, error announcements
- [ ] T054 Create `src/app/features/login/pages/login-page.component.spec.ts` accessibility tests: 3+ tests verifying keyboard navigation, focus management, loading state announcement
- [ ] T055 Run accessibility audit on login page (e.g., axe DevTools): verify WCAG 2.1 AA compliance, no violations

---

## Phase 5: US3 - Remember Me & Session Features

### Story Goal
Login form includes "Remember me" checkbox (UI-only, non-functional per spec), session persists only in-memory for current browser tab (no cross-tab sync, no persistence), and user can test session clearing on page refresh.

### Independent Test Criteria
- "Remember me" checkbox displayed on login form but has no functional effect
- Session maintained in-memory only (no localStorage/sessionStorage)
- On page refresh, user is logged out and redirected to /login
- Each browser tab maintains independent session (no synchronization)
- AuthService state Observable updates correctly on login/logout

### Phase 5 Tasks

- [ ] T056 [P] Add "Remember me" checkbox to login form HTML (UI-only, styled with TailwindCSS)
- [ ] T057 Add checkbox label with proper `for` attribute and accessibility
- [ ] T058 Add HTML comment in form component: "Note: Remember me checkbox is UI-only and non-functional (in-memory session only)"
- [ ] T059 Create `src/app/features/login/services/auth.service.spec.ts` session tests: 2+ tests verifying session is in-memory only, no localStorage usage, session clears on page refresh simulation
- [ ] T060 Create user documentation in `src/app/features/login/README.md` with "Session Management" section explaining: in-memory session, cleared on refresh, independent per tab

---

## Phase 6: US4 - Error Handling & User Feedback

### Story Goal
Login form displays error messages clearly for invalid credentials, network errors, and other failures. Users receive immediate feedback on form submission success/failure with loading state during authentication.

### Independent Test Criteria
- Invalid credentials display error: "Invalid email or password"
- Form submission with invalid credentials shows error message above form
- Loading state displays spinner during authentication
- Error message cleared when user attempts new login
- Submit button shows loading state while request is in-flight

### Phase 6 Tasks

- [ ] T061 [P] Add error display box to form template with `role="alert"` for screen reader announcement
- [ ] T062 [P] Implement error clearing on new login attempt (reset error$ Observable)
- [ ] T063 Add error message for invalid credentials: "Invalid email or password" (from MockAuthService)
- [ ] T064 [P] Add visual error styling: red background, red text, border-red-200, p-4, rounded-lg
- [ ] T065 Create `src/app/features/login/components/login-form/login-form.component.spec.ts` error handling tests: 2+ tests verifying error display, error clearing on new attempt

---

## Phase 7: Route Protection & Navigation

### Story Goal
Protected routes (e.g., /dashboard) are guarded by AuthGuard and redirect unauthenticated users to /login. Public routes (/login) redirect authenticated users to /dashboard.

### Independent Test Criteria
- Unauthenticated user attempting to access /dashboard redirected to /login
- Authenticated user accessing /login redirected to /dashboard
- AuthGuard allows navigation when token is valid
- AuthGuard blocks navigation and redirects when token is invalid
- Route guards properly configured in app.routes.ts

### Phase 7 Tasks

- [ ] T066 [P] Create /dashboard stub route in `src/app/app.routes.ts` (placeholder for protected content): `{ path: 'dashboard', canActivate: [authGuard], component: DashboardComponent }`
- [ ] T067 [P] Create `src/app/features/dashboard/dashboard.component.ts` placeholder component displaying user profile (email, login time)
- [ ] T068 Add root redirect: `{ path: '', redirectTo: '/login', pathMatch: 'full' }`
- [ ] T069 Apply AuthGuard to protected routes in `src/app/app.routes.ts`
- [ ] T070 Verify route configuration in `src/app/app.routes.ts`: lazy-loaded login feature, protected dashboard, root redirect
- [ ] T071 Create `src/app/features/login/guards/auth.guard.spec.ts` integration tests: 2+ tests verifying guard redirects to login, allows authenticated navigation

---

## Phase 8: Polish & Cross-Cutting Concerns

### Goal
Ensure comprehensive test coverage (20+ tests), remove any Angular boilerplate, verify build passes, run all tests, document testing strategy, and prepare for deployment.

### Independent Test Criteria
- All unit tests pass (20+ total across services, guards, components)
- Build passes without errors: `npm run build` successful
- No Angular starter boilerplate remaining in codebase
- Component CSS files are empty or removed (TailwindCSS utilities only)
- In-memory session strategy verified (no localStorage anywhere)
- Feature documentation complete and comprehensive

### Phase 8 Tasks

- [ ] T082 [P] Run complete test suite: `npm run test` and verify all tests pass (20+ tests total)
- [ ] T083 Run build verification: `npm run build` and ensure production bundle compiles without errors
- [ ] T084 Create `src/app/features/login/README.md` Testing section with: test strategy, running tests, test coverage target (80%+), test file organization
- [ ] T085 [P] Verify lazy-loading works: build feature into bundle, verify login.routes.ts exports `loginRoutes` correctly
- [ ] T086 Document authentication flow in `src/app/features/login/README.md`: user navigates to /login → enters credentials → AuthService validates → redirects to /dashboard or shows error
- [ ] T087 [P] Create `src/app/features/login/TROUBLESHOOTING.md` with common issues: session not persisting (expected, in-memory only), localStorage errors (no localStorage used), navigation not working (check AuthGuard)
- [ ] T088 Verify no localStorage/sessionStorage calls exist in codebase: search project for "localStorage", "sessionStorage", confirm none found
- [ ] T089 [P] Add final verification checklist to `src/app/features/login/README.md`: build passes, tests pass, lazy-loading works, no boilerplate, in-memory session only
- [ ] T090 Prepare deployment documentation: environment setup, build steps, test steps, deployment instructions

---

## Dependencies & Execution Order

### Dependency Graph
```
Phase 1: Setup & Shell
    ↓
Phase 2: Foundational (Models, Services, Guards)
    ↓
Phase 3: US1 Login UI
    ├──→ Phase 4: Form Validation & Accessibility
    ├──→ Phase 5: Remember Me & Session
    ├──→ Phase 6: Error Handling
    └──→ Phase 7: Route Protection
        ↓
Phase 8: Polish & Testing
```

### Parallel Execution Opportunities

**Phase 1 (Parallel within phase):**
- T005/T006: Update app.routes.ts and verify app.config.ts can run in parallel
- T008/T009/T010/T011: Create navbar HTML and apply styles in parallel

**Phase 2 (Parallel within phase):**
- T014-T017: Create all 4 models in parallel (no dependencies)
- T018-T019: MockAuthService implementation and tests in parallel
- T020-T025: AuthService implementation and tests in parallel
- T026-T027: AuthGuard implementation and tests in parallel

**Phase 3 (Parallel within phase):**
- T034-T041: LoginFormComponent implementation in parallel with LoginPageComponent (T028-T033)
- T042-T043: Component tests can run in parallel

**Phase 4-7 (Conditional Parallelization):**
- Phase 4 & 5 can run in parallel (form validation ≠ remember me)
- Phase 6 can run in parallel with Phase 4-5 (error handling ≠ validation/session)
- Phase 7 requires Phase 3 complete but can run during Phase 4-6

**Phase 8 (Sequential):**
- Must run after Phases 1-7 complete for final verification

### Recommended MVP Scope (Phase 3 Only)
For initial deliverable focusing on centered responsive login UI with minimal features:
- Complete Phase 1: Setup & Shell
- Complete Phase 2: Foundational Services
- Complete Phase 3: Login UI with centered card layout
- **Total: 39 tasks** (covers all UI requirements)

### Full Feature Scope
- Complete all Phases 1-8: **90 tasks total**
- Includes validation, accessibility, error handling, route protection, comprehensive testing

---

## Build & Test Verification Commands

```bash
# Install dependencies
npm install

# Run development server
npm run start

# Build for production
npm run build

# Run unit tests
npm run test

# Run specific test file
npm run test -- src/app/features/login/services/auth.service.spec.ts

# Lint code
npm run lint

# Format code
npm run format
```

---

## Key Technical Decisions

1. **In-Memory Session Only**: State maintained in BehaviorSubject, NO localStorage persistence (cleared on page refresh)
2. **TailwindCSS Utilities**: All styling via utility classes, NO component-scoped CSS (app.scss deleted)
3. **Angular 21 Standalone Components**: Feature-based, lazy-loaded, no NgModules
4. **Reactive Forms**: Email + password controls with real-time validation
5. **Functional Guards**: AuthGuard implemented as CanActivateFn (modern Angular API)
6. **MockAuthService**: Development-only credential validation for testing
7. **WCAG 2.1 AA**: Focus rings, ARIA labels, live regions, 44×44px touch targets
8. **Responsive Design**: Mobile-first, breakpoints: mobile (full-width), sm+ (384px max-width)

---

## Success Criteria

### UI/UX Refinement Requirements
- [x] ✅ Centered login page (full-height viewport centering)
- [x] ✅ Responsive card (mobile full-width, desktop 384px)
- [x] ✅ Full-width form fields and submit button
- [x] ✅ Clean minimal design (white card, soft shadow, rounded corners)
- [x] ✅ TailwindCSS utilities only (no component CSS)
- [x] ✅ Angular boilerplate removed
- [x] ✅ Auth-aware navbar with conditional display

### Functional Requirements
- [ ] ⏳ Login form accepts email and password
- [ ] ⏳ Form validation with error messages
- [ ] ⏳ Successful login redirects to /dashboard
- [ ] ⏳ Logout clears session and redirects to /login
- [ ] ⏳ Protected routes guarded by AuthGuard
- [ ] ⏳ Remember me checkbox UI (non-functional)
- [ ] ⏳ Loading state during authentication

### Testing Requirements
- [ ] ⏳ 20+ unit tests covering services, guards, components
- [ ] ⏳ Accessibility tests (WCAG 2.1 AA)
- [ ] ⏳ Integration tests for auth flow
- [ ] ⏳ All tests passing

### Documentation Requirements
- [x] ✅ Feature README (400+ lines)
- [ ] ⏳ Testing documentation
- [ ] ⏳ Troubleshooting guide
- [ ] ⏳ Deployment guide

---

**Status Summary:**
- **Phase 1**: ✅ Complete (13/13 tasks)
- **Phase 2**: ✅ Complete (13/13 tasks)  
- **Phase 3**: ✅ Complete (13/13 tasks)
- **Phase 4**: ⏳ Not started (10/10 tasks)
- **Phase 5**: ⏳ Not started (5/5 tasks)
- **Phase 6**: ⏳ Not started (5/5 tasks)
- **Phase 7**: ⏳ Not started (6/6 tasks)
- **Phase 8**: ⏳ Not started (9/9 tasks)

**Overall Progress**: 39/90 tasks complete (43% - UI/UX Phase MVP delivered)

**Next Phase**: Phase 4 - Form Validation & Accessibility (recommended 5-7 tasks from this phase to reach 50% feature completion)
