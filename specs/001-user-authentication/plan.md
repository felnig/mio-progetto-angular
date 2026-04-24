# Implementation Plan: User Authentication

Branch: `001-user-authentication-refinement` | Date: 2026-04-24 | Spec: [spec.md](spec.md)  
Input: Feature specification and UI clarifications from Session 2026-04-24

## Summary

Implement a user authentication system for an Angular 21 standalone-first application with a centered, responsive login form. The feature provides mock-based login/logout with in-memory session management, route guards for access control, and a minimal app shell with auth-aware navbar. The UI uses TailwindCSS for centering, responsive card layout, and accessibility (WCAG 2.1 AA baseline). Session state is cleared on page refresh per experimental mock-auth strategy.

## Technical Context

**Language/Version**: TypeScript 5.x, Angular 21  
**Primary Dependencies**: Angular, Angular Router, Reactive Forms, TailwindCSS  
**Storage**: In-memory only (session cleared on page refresh)  
**Testing**: Angular TestBed, Karma/Jasmine (default Angular 21 test runner), Router testing utilities  
**Target Platform**: Web application, modern browsers (Chrome, Firefox, Safari, Edge)  
**Project Type**: Single-page frontend application with feature-based lazy-loaded routing  
**Performance Goals**: Fast login page load via lazy-loaded feature route, responsive layout, keyboard/touch accessibility  
**Constraints**:

- Standalone-first Angular architecture (components, directives, pipes)
- TailwindCSS as primary styling system; no component-scoped CSS
- All top-level feature routes must be lazy-loaded
- Feature-based organization under `src/app/features/login/`
- Unit tests mandatory for services, components, guards, and form validation
- Strict linting (TypeScript strict mode, Angular template strictness)
- No persistence to localStorage/sessionStorage (experimental in-memory only)
- Mock authentication service (no backend API integration)

**Scale/Scope**: 
- 1 lazy-loaded feature with 1 public route (`/login`) and 1 protected route (`/dashboard`)
- 2 main components: LoginPageComponent (orchestrator), LoginFormComponent (presentational)
- 1 service: AuthService (mock login/logout/session management)
- 1 guard: AuthGuard (route protection)
- 4 models: User, AuthCredentials, AuthResponse, AuthState
- 5 test suites: AuthService, AuthGuard, LoginFormComponent, LoginPageComponent, accessibility
- 1 root app shell component with minimal navbar and `<router-outlet>`

## Constitution Check

**GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.**

### Angular Architecture Gates

- [x] Uses Angular 21 with standalone components for all new code
  - LoginFormComponent: standalone
  - LoginPageComponent: standalone
  - AuthGuard: functional guard (standalone)
  - AuthService: provided at root (standalone pattern)
- [x] Does not introduce new application-level `NgModule` patterns
  - No modules in feature; all components standalone
  - Root AppComponent also standalone
- [x] Uses explicit component imports and modern Angular APIs
  - Standalone inputs/outputs, dependency injection, functional guards

### Feature Architecture Gates

- [x] Organizes code by feature under `src/app/features/login/`
  - Structure: pages/, components/, services/, guards/, models/
  - All feature logic contained within the feature folder
- [x] Keeps feature internals isolated from other features
  - Login feature is self-contained; no cross-feature imports
  - AuthService provided at root for cross-app access (auth is cross-feature concern per constitution)
- [x] Limits `shared/` and `core/` to true cross-feature concerns
  - AuthService, AuthGuard → provided at root (authentication is cross-app)
  - LoginForm component local to feature (not shared)

### Routing Gates

- [x] All top-level feature routes are lazy-loaded
  - Feature route loaded via `loadChildren: () => import('src/app/features/login/login.routes').then(m => m.LOGIN_ROUTES)`
  - Child routes (`/login`, `/dashboard` protections) managed within feature
- [x] Uses `loadChildren` for multi-route feature area
  - Login feature has multiple routes with guards; `loadChildren` is appropriate
- [x] Keeps guards/resolvers/providers colocated with owning feature
  - AuthGuard in `features/login/guards/`
  - AuthService in `features/login/services/` (but provided at root)

### Styling Gates

- [x] TailwindCSS is primary styling approach
  - All layout: `flex`, `justify-center`, `items-center`, `h-screen`, `w-full`, responsive classes
  - All spacing, borders, typography via Tailwind utilities
  - No component-scoped CSS or SCSS
- [x] Global CSS is minimal and justified
  - Only resets and foundational styles in global stylesheet
- [x] No competing styling system is introduced
  - Tailwind + Angular utility classes only

### Testing Gates

- [x] Unit tests are planned for all non-trivial services, components, guards
  - AuthService unit tests (mock login, logout, isAuthenticated)
  - AuthGuard unit tests (redirect when unauthenticated)
  - LoginFormComponent unit tests (form validation, error display)
  - LoginPageComponent unit tests (form submission, redirect)
- [x] Regression tests planned for edge cases
  - Page refresh clears session
  - Multiple tabs maintain independent sessions
  - Tab focus management after errors
- [x] Routing behavior is tested
  - AuthGuard redirects to `/login` when unauthenticated
  - AuthGuard allows navigation when authenticated

### Quality Gates

- [x] TypeScript strict mode enabled
- [x] Angular template strictness enabled
- [x] Lint passes with zero errors (will be verified in implementation phase)
- [x] CI enforces lint and unit tests

**GATE STATUS: ✅ PASS** – No violations; all architecture principles aligned.

## Project Structure

### Documentation (this feature)

```text
specs/001-user-authentication/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (TBD)
├── data-model.md        # Phase 1 output (TBD)
├── quickstart.md        # Phase 1 output (TBD)
├── spec.md              # Feature specification
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
└── app/
    ├── app.component.ts         # Root shell (minimal navbar, router-outlet)
    ├── app.config.ts            # Bootstrap config
    ├── app.routes.ts            # Root routing (lazy-load login feature)
    ├── core/
    │   └── [shared services, interceptors]
    ├── shared/
    │   ├── ui/
    │   ├── types/
    │   └── utils/
    └── features/
        └── login/
            ├── login.routes.ts           # Feature route definitions
            ├── pages/
            │   └── login-page/
            │       ├── login-page.component.ts
            │       ├── login-page.component.html
            │       ├── login-page.component.scss (Tailwind utilities only)
            │       └── login-page.component.spec.ts
            ├── components/
            │   └── login-form/
            │       ├── login-form.component.ts
            │       ├── login-form.component.html
            │       ├── login-form.component.scss (Tailwind utilities only)
            │       └── login-form.component.spec.ts
            ├── services/
            │   ├── auth.service.ts
            │   ├── auth.service.spec.ts
            │   ├── mock-auth.service.ts
            │   └── mock-auth.service.spec.ts
            ├── guards/
            │   ├── auth.guard.ts
            │   └── auth.guard.spec.ts
            ├── models/
            │   ├── user.model.ts
            │   ├── auth-credentials.model.ts
            │   ├── auth-response.model.ts
            │   └── auth-state.model.ts
            └── __tests__/                # Integration tests if needed

src/styles.scss                          # Global styles (minimal, resets only)
tailwind.config.ts                       # Tailwind configuration
```

**Structure Decision**:  
- Feature-based architecture: all login-related code under `src/app/features/login/`
- Lazy-load feature via `loadChildren` in root routing
- AuthService and AuthGuard provided at root (authentication is cross-app concern)
- LoginFormComponent and LoginPageComponent local to feature (not shared)
- All styling via TailwindCSS utilities; no component-scoped CSS
- Root app shell minimal: navbar with authenticated user info + `<router-outlet>`

## Phase 0: Research

### 1. Feature Routing Approach
**Decision**: Use `loadChildren` with nested routes within the login feature.
**Rationale**: Feature has multiple routes (`/login` public, `/dashboard` protected) and internal guards. `loadChildren` keeps the entire feature together and lazy-loaded.
**Implementation**: `login.routes.ts` will export `LOGIN_ROUTES` with nested children; root app uses `loadChildren: () => import().then(m => m.LOGIN_ROUTES)`.

### 2. State Management Approach
**Decision**: Angular Signals + RxJS in AuthService; no external state library.
**Rationale**: 
- Session is in-memory only and simple (authenticated status + user email)
- Experimental project doesn't justify NgRx or Akita
- AuthService as a singleton manages state; components inject and subscribe to Signals
- Signals provide reactive updates without extra dependencies
**Implementation**: AuthService exposes: `currentUser$: Signal<User | null>`, `isAuthenticated$: Signal<boolean>`, and imperative methods `login()`, `logout()`.

### 3. Data and API Integration
**Decision**: Mock authentication service; no backend API.
**Rationale**: Project is experimental. MockAuthService accepts any email matching RFC 5322 and password >= 6 chars.
**Implementation**: 
- AuthService delegates to MockAuthService
- No HTTP client needed
- DTOs: AuthCredentials (email, password), AuthResponse (success, user, message)
- Mapping: AuthCredentials → user object stored in session

### 4. UI Composition
**Decision**: LoginPageComponent (orchestrator) + LoginFormComponent (presentational).
**Rationale**: 
- LoginPageComponent: receives login form submission, calls AuthService, handles redirect
- LoginFormComponent: reactive form, validation display, keyboard/accessibility focus
- Separation of concerns: orchestration vs. presentation
**Implementation**: 
- LoginFormComponent: @Input() for config, @Output() for (submit), (cancel)
- LoginPageComponent: handles navigation, error state, loading state
- Root AppComponent: minimal navbar shell

### 5. Testing Strategy
**Decision**: Comprehensive unit tests covering:
- AuthService: login success/failure, logout, isAuthenticated check, session clear on refresh
- AuthGuard: redirects unauthenticated users to `/login`, allows authenticated users, handles token expiry
- LoginFormComponent: form validation (email/password), error display, keyboard navigation (Tab/Enter), ARIA attributes
- LoginPageComponent: form submission, redirect, error display
- Accessibility: focus management, live regions, keyboard-only flow
**Rationale**: Mandatory per constitution. Auth flows are critical; must test happy path, error cases, and edge cases (refresh, multiple tabs, focus).
**Implementation**: Use Angular TestBed, Router testing utilities, spy on navigation.

### 6. Styling Strategy
**Decision**: TailwindCSS utilities for all layout, spacing, typography, borders.
**Rationale**: 
- Centering: `flex h-screen items-center justify-center`
- Responsive card: `w-full sm:w-96 px-4` (full-width mobile, fixed on sm+)
- Accessibility: `focus:outline-none focus:ring-2 focus:ring-blue-500` for focus indicators
- Minimal aesthetic: `border-gray-300 rounded-lg shadow-sm`
**Implementation**: 
- No SCSS or component CSS
- Navbar uses Tailwind: `bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center`
- Forms use Tailwind: `border border-gray-300 rounded px-3 py-2 w-full focus:ring-2`
- Error messages: `text-red-600 text-sm mt-1` with live region announcement

**Output**: research.md (to be generated)

## Phase 1: Design

### 1. Data / View Model Design

**Domain Models**:
- **User**: `{ email: string, id?: string, authenticatedAt?: Date }`
- **AuthCredentials**: `{ email: string, password: string }`
- **AuthResponse**: `{ success: boolean, user?: User, message?: string }`
- **AuthState**: `{ currentUser: User | null, isAuthenticated: boolean, loading: boolean, error: string | null }`

**Form Models**:
- **LoginFormValue**: `{ email: string, password: string, rememberMe: boolean }`
- **FormErrors**: `{ [key: string]: string | null }` (validation errors per field)

**Validation Rules**:
- Email: RFC 5322 format (Angular `Validators.email`)
- Password: minimum 6 characters (`Validators.minLength(6)`)
- Required fields: email and password (`Validators.required`)

**State Shape** (in AuthService):
```typescript
private currentUser = signal<User | null>(null);
private isAuthenticated = computed(() => this.currentUser() !== null);
private error = signal<string | null>(null);
```

**Loading, Error, Success States**:
- Loading: AuthService triggers loading state during login attempt
- Error: Invalid credentials → "Invalid email or password" message; Network error → appropriate message
- Success: User redirected to `/dashboard`; session maintained until page refresh

**Output**: data-model.md (to be generated)

### 2. Contract Design

**Status**: N/A – No external backend APIs or cross-system contracts. Mock authentication is internal.

### 3. Quickstart / Validation Path

Quickstart document will cover:
- Setup steps for the feature branch
- How to run the application
- How to navigate to the feature
- How to run lint and unit tests
- How to validate lazy-loaded routing behavior
- How to validate major UX flows manually

**Output**: quickstart.md (to be generated)

## Phase 2: Implementation Strategy

### Feature Decomposition

1. **Scaffold & Routing**
   - Create `src/app/features/login/login.routes.ts` with feature routes
   - Create root routing entry point
   - Create lazy-load configuration
   - Update `app.routes.ts` to lazy-load login feature

2. **Models & Services**
   - Define models: User, AuthCredentials, AuthResponse, AuthState
   - Create AuthService with Signals state management
   - Create MockAuthService with mock login logic
   - Create AuthGuard functional guard

3. **Root App Shell**
   - Update `app.component.ts` to display minimal navbar
   - Navbar shows user email (if authenticated) and logout button
   - Update `app.component.html` to render navbar + `<router-outlet>`
   - Remove placeholder/boilerplate Angular content

4. **Login Page & Form Components**
   - Create LoginPageComponent (orchestrator, page-level)
   - Create LoginFormComponent (presentational, reactive form)
   - Implement form validation with error display
   - Implement accessibility: ARIA labels, live regions, focus management

5. **Styling (TailwindCSS)**
   - Apply centered viewport layout: `flex h-screen items-center justify-center`
   - Create card container: `bg-white rounded-lg shadow-sm border border-gray-300 w-full sm:w-96 p-6`
   - Apply responsive utilities: `w-full sm:w-96 px-4`
   - Add focus indicators and hover states

6. **Unit Tests**
   - AuthService tests (login, logout, state transitions)
   - AuthGuard tests (route protection)
   - LoginFormComponent tests (form validation, error display, keyboard nav)
   - LoginPageComponent tests (submission, redirect)
   - Accessibility tests (keyboard navigation, ARIA attributes, live regions)

7. **Polish & Accessibility**
   - Verify WCAG 2.1 AA compliance
   - Add password show/hide toggle
   - Ensure 44x44px minimum touch targets
   - Test keyboard-only navigation (Tab, Enter, Escape)
   - Add screen reader announcements for errors

### Expected Task Grouping

1. **Routing & Scaffolding** → Create feature routes, lazy-load setup
2. **Models & Services** → Define domain models, AuthService, MockAuthService
3. **Guards** → Create and test AuthGuard
4. **Root Shell** → Update app.component, remove boilerplate
5. **Login Page Component** → Orchestration, routing, error handling
6. **Login Form Component** → Reactive form, validation, accessibility
7. **Styling & Layout** → TailwindCSS implementation, responsive design
8. **Unit Tests** → Comprehensive test coverage per constitution
9. **Accessibility & Polish** → ARIA, focus management, keyboard nav
10. **Lint & Final Review** → Ensure strict mode, template strictness, lint pass

### Testing Expectations

- **AuthService**: 5+ test cases (login success, invalid credentials, logout, session state, refresh behavior)
- **AuthGuard**: 3+ test cases (allow authenticated, redirect unauthenticated, prevent access to login when authenticated)
- **LoginFormComponent**: 6+ test cases (valid submission, validation errors, field-level errors, keyboard navigation, ARIA attributes)
- **LoginPageComponent**: 4+ test cases (form submission, redirect, error display, loading state)
- **Accessibility**: 3+ test cases (keyboard navigation, live regions, focus indicators)
- **Total**: 20+ unit tests covering core behavior, error cases, and edge cases

## Project-Specific Planning Rules

### Angular Rules

- Use standalone components for LoginFormComponent, LoginPageComponent, root AppComponent
- Inject AuthService into components; access state via Signals
- Keep LoginPageComponent as orchestrator; LoginFormComponent as pure presentational
- Use OnInit, OnDestroy for lifecycle management; prefer Signals over manual subscriptions

### Routing Rules

- Lazy-load login feature via `loadChildren`
- AuthGuard applied to protected routes (`/dashboard` and others)
- No eager imports of feature routes
- Route structure: `/login` (public), `/dashboard` (protected, guards applied)

### Tailwind Rules

- Use utility-first styling everywhere
- No component-scoped SCSS or CSS (Tailwind only)
- Responsive prefixes: `sm:`, `md:`, `lg:` for breakpoints
- Focus indicators: `focus:ring-2 focus:ring-blue-500 focus:outline-none`

### Architecture Rules

- AuthService and AuthGuard are root-level concerns (authentication is cross-app)
- LoginFormComponent and LoginPageComponent are feature-local (not shared)
- No cross-feature imports; all communication via services

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| None – All architecture principles aligned | N/A | N/A |

---

## Plan Output Checklist

- [x] Technical context is complete (no NEEDS CLARIFICATION)
- [x] Constitution gates were checked and passed
- [x] Feature structure aligned with Angular 21 standalone + feature-based architecture
- [x] Routing strategy is lazy-loaded by default
- [x] Testing strategy is explicit and sufficient (20+ tests planned)
- [x] Tailwind usage clearly defined (no component CSS)
- [x] No unjustified exceptions (complexity tracking is clean)
- [x] Phase 0 (research decisions) finalized
- [x] Phase 1 (design models and structure) defined
- [x] Phase 2 (implementation decomposition) detailed
- [ ] research.md generated (next step)
- [ ] data-model.md generated (next step)
- [ ] quickstart.md generated (next step)
- [ ] tasks.md generated via `/speckit.tasks` (phase 2 output)

---

**Status**: ✅ Implementation Plan Complete  
**Next Command**: `/speckit.tasks` to generate task list from this plan