# Login Feature: User Authentication with Centered Responsive UI

**Angular 21 standalone-first authentication feature with mock credentials, in-memory session management, and WCAG 2.1 AA accessibility.**

## Overview

This feature provides:
- ✅ User login with email/password validation (RFC 5322 format, 6+ char passwords)
- ✅ Mock authentication service (no backend API required)
- ✅ In-memory session storage only (cleared on page refresh)
- ✅ Route protection for authenticated users via AuthGuard
- ✅ Centered, responsive login page (mobile-first TailwindCSS design)
- ✅ WCAG 2.1 AA accessibility (keyboard navigation, ARIA, focus indicators, live regions)
- ✅ Comprehensive error handling with real-time validation feedback
- ✅ Auth-aware navbar in root app shell showing user email + logout

## UI/UX Design

### Layout Strategy
- **Centering**: Login page centered vertically and horizontally in full viewport (`flex h-screen items-center justify-center`)
- **Responsive Card**: Auth card container with constrained width:
  - Mobile (< 640px): `w-full px-4` (full-width with side padding)
  - Desktop (≥ 640px): `max-w-md` (~384px fixed width)
- **Mobile-First**: Designed for mobile first, then enhanced for larger screens
- **Minimal UI**: Clean white card on subtle gradient background, light borders, adequate spacing

### TailwindCSS Styling
- **No component CSS**: All styling via TailwindCSS utility classes (no component-scoped SCSS)
- **Utilities Used**:
  - Centering: `flex h-screen items-center justify-center`
  - Card: `bg-white rounded-lg shadow-xl p-8 max-w-md`
  - Responsive sizing: `w-full sm:w-96` for adaptive width
  - Focus indicators: `focus:ring-2 focus:ring-indigo-500 focus:outline-none`
  - Touch targets: `min-h-10 min-w-10` (44x44px minimum for mobile accessibility)

### Form Structure
- **Title**: "Welcome Back" heading
- **Email Field**: Required, RFC 5322 validation, error message below
- **Password Field**: Required, 6+ chars validation, error message below
- **Remember Me**: UI checkbox (non-functional per spec)
- **Submit Button**: Full-width, disabled when form invalid or loading
- **Auth Error**: Displayed above form in error container
- **Demo Credentials**: Info box showing test email/password

### Accessibility Features
- **WCAG 2.1 AA**: Keyboard navigation, focus management, color contrast
- **Keyboard Support**:
  - Tab: Navigate through fields
  - Enter: Submit form
  - Shift+Tab: Reverse navigation
- **Screen Reader Support**:
  - Form labels associated with inputs via `for` attribute
  - Error messages announced via ARIA live regions (`role="alert"`)
  - Loading states announced
- **Visual Indicators**:
  - Focus rings on all interactive elements
  - Error states with red borders and text
  - Loading spinner during authentication
  - Button disabled state styling

## Architecture

### Technology Stack
- **Framework**: Angular 21 (standalone components, no NgModules)
- **Styling**: TailwindCSS utilities only
- **Forms**: Reactive Forms with Validators
- **State**: RxJS Observables (BehaviorSubject, no Signals in current implementation)
- **Testing**: Angular TestBed + Karma/Jasmine
- **Routing**: Lazy-loaded feature via `loadChildren`

### Feature-Based Structure
```
src/app/features/login/
├── pages/                          # Page-level components
│   ├── login-page.component.ts
│   ├── login-page.component.html
│   ├── login-page.component.scss
│   └── login-page.component.spec.ts
├── components/                     # Presentational components
│   └── login-form/
│       ├── login-form.component.ts
│       ├── login-form.component.html
│       ├── login-form.component.scss
│       └── login-form.component.spec.ts
├── services/                       # Authentication services
│   ├── auth.service.ts
│   ├── auth.service.spec.ts
│   ├── mock-auth.service.ts
│   └── mock-auth.service.spec.ts
├── guards/                         # Route protection
│   ├── auth.guard.ts
│   └── auth.guard.spec.ts
├── models/                         # TypeScript interfaces
│   ├── user.model.ts
│   ├── auth-credentials.model.ts
│   ├── auth-response.model.ts
│   └── auth-state.model.ts
├── login.routes.ts                # Feature routing
└── README.md                       # This file
```

## Key Components

### Services

**AuthService**: Main authentication state management (in-memory session only)
- Location: `services/auth.service.ts`
- Provided at root level via `providedIn: 'root'`
- Observable streams:
  - `isAuthenticated$`: Boolean indicating if user is authenticated
  - `user$`: Current user object (email, id, loginTime)
  - `loading$`: Boolean indicating login in progress
  - `error$`: Error message string (null if no error)
- Methods:
  - `login(credentials)`: Authenticate with email/password
  - `logout()`: Clear session and redirect to login
  - `isTokenValid()`: Check if in-memory token is still valid
  - `getToken()`: Get current in-memory token (or null)

**MockAuthService**: Mock credential validation (development/testing)
- Location: `services/mock-auth.service.ts`
- Validates credentials without backend API:
  - Email: Must match RFC 5322 format
  - Password: Must be 6+ characters
- Test credentials:
  - `user@example.com` / `password123`
  - `test@test.com` / `test1234`

### Components

**LoginPageComponent**: Page container and orchestrator
- Location: `pages/login-page.component.ts`
- Responsibilities:
  - Manages authentication flow
  - Handles redirect for already-authenticated users
  - Displays loading state
  - Renders LoginFormComponent

**LoginFormComponent**: Login form with validation
- Location: `components/login-form/login-form.component.ts`
- Features:
  - Reactive Forms with validators
  - Real-time validation feedback
  - Field-level error messages
  - Loading state during submission
  - Keyboard support (Enter to submit)
  - Accessibility: Labels, ARIA attributes, focus management

### Guards

**AuthGuard**: Route protection
- Location: `guards/auth.guard.ts`
- Protects routes by checking in-memory token validity
- Redirects unauthenticated users to `/login`
- Prevents access to protected areas like `/dashboard`

## Session Management

### In-Memory Strategy (⚠️ Experimental)

**Current Implementation**:
- Session state stored in **in-memory BehaviorSubject** (NO localStorage/sessionStorage)
- Session **cleared on page refresh** (user must re-authenticate)
- Each browser tab/window maintains **independent session**
- Multiple tabs are **not synchronized**

**Important Notes**:
1. **No Persistence**: Closing browser or refreshing page logs user out
2. **Development Only**: This is an experimental mock approach
3. **Production**: Use secure HTTP-only cookies with backend session management

**Migration to Production**:
```typescript
// Replace MockAuthService with API-based authentication
// Replace in-memory BehaviorSubject with secure HTTP cookie management
// AuthGuard should check `withCredentials` flag on HTTP calls
```

## Testing

### Demo Credentials
```
Email: user@example.com
Password: password123

Alternative:
Email: test@test.com
Password: test1234
```

### Manual Testing Checklist
- [ ] Navigate to `/login` (centered, responsive layout visible)
- [ ] Enter valid email (e.g., `user@example.com`)
- [ ] Enter valid password (e.g., `password123`)
- [ ] Click "Sign In" button
- [ ] Should redirect to `/dashboard` (or protected route)
- [ ] Navbar shows user email + Logout button
- [ ] Click Logout → redirected to `/login`
- [ ] Try invalid email (e.g., `invalid`) → error shown
- [ ] Try short password (< 6 chars) → error shown
- [ ] Refresh page → redirected to `/login` (session cleared)
- [ ] Test on mobile (320px), tablet (768px), desktop (1024px+)

### Unit Testing
```bash
# Run all tests
npm run test

# Run with coverage
npm run test -- --code-coverage

# Watch mode
npm run test -- --watch
```

Test suites covering:
- AuthService: Login, logout, token validation, state management
- MockAuthService: Credential validation, email/password rules
- LoginFormComponent: Form validation, error display, submission
- LoginPageComponent: Navigation, redirect logic
- AuthGuard: Route protection, redirect behavior
- Accessibility: Keyboard navigation, ARIA attributes, live regions

## Styling

### TailwindCSS Classes Applied

**Login Page Container**:
```html
<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
```

**Auth Card**:
```html
<div class="w-full max-w-md bg-white rounded-lg shadow-xl p-8">
```

**Form Fields**:
```html
<input class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
```

**Navbar (Root App)**:
```html
<header class="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 h-16">
```

### Responsive Breakpoints
- **Mobile**: `< 640px` (default)
- **Small (sm)**: `≥ 640px`
- **Medium (md)**: `≥ 768px`
- **Large (lg)**: `≥ 1024px`
- **XL**: `≥ 1280px`

## Usage Guide

### Setup in App
The login feature is lazy-loaded and automatically available:

```typescript
// In app.routes.ts
export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () =>
      import('./features/login/login.routes').then((m) => m.loginRoutes),
  },
];
```

### Protect Routes
Apply AuthGuard to routes requiring authentication:

```typescript
import { AuthGuard } from './features/login/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadComponent: () => import('./features/dashboard/dashboard.component'),
  },
];
```

### Access Auth State
Inject AuthService to access authentication state:

```typescript
export class MyComponent {
  constructor(private authService: AuthService) {}

  isAuthenticated$ = this.authService.isAuthenticated$;
  currentUser$ = this.authService.user$;
}
```

## Troubleshooting

**Issue**: Login button disabled
- **Solution**: Ensure email is valid format and password is 6+ characters

**Issue**: Can't login with demo credentials
- **Solution**: Use exact demo credentials: `user@example.com` / `password123`

**Issue**: Session cleared on page refresh
- **Solution**: This is expected behavior for in-memory session. For persistent sessions, migrate to backend API

**Issue**: Navbar not showing logout button
- **Solution**: Ensure AuthService is injected in root App component and observables are properly subscribed

## Future Enhancements

- [ ] Replace MockAuthService with real API authentication
- [ ] Add Remember Me functionality (persist token securely)
- [ ] Implement session refresh tokens
- [ ] Add multi-factor authentication (MFA)
- [ ] Add password reset flow
- [ ] Add user registration
- [ ] Improve error messages with specific error codes
- [ ] Add rate limiting for login attempts


```typescript
isAuthenticated$ = this.authService.isAuthenticated$;
user$ = this.authService.user$;
```

### Logout

```typescript
logout() {
  this.authService.logout();
  // User redirected to /login by guard
}
```

## Architecture Decisions

### In-Memory Session Storage

- **Why**: Explicit requirement, simplifies state management, security (not visible in storage)
- **Consequence**: Session clears on page refresh, users must re-authenticate
- **Production**: Replace with API-backed persistent session and secure HTTP-only cookies

### Mock Authentication

- **Why**: Experimental project, rapid development without backend infrastructure
- **Validation**: Email (RFC 5322) + Password (6+ chars)
- **Credentials**: Any valid email format with 6+ char password works
- **Production**: Replace MockAuthService with API service implementing same interface

### Feature-Based Structure

- **Why**: Clear ownership, isolated feature, easier maintenance
- **Structure**: Own pages, components, services, models, guards
- **Boundaries**: No cross-feature dependencies, explicit APIs

## Testing

Run tests with:

```bash
ng test
```

Test coverage includes:
- AuthService: Login, logout, state management, in-memory behavior
- MockAuthService: Email/password validation, token generation
- LoginFormComponent: Form validation, submission, error display
- LoginPageComponent: Navigation, loading state
- AuthGuard: Token validation, redirects
- Page refresh session clearing
- Multi-tab independence

## Production Considerations

For production deployment:
1. Replace MockAuthService with real API service
2. Implement persistent session with backend
3. Use secure HTTP-only cookies for tokens (not localStorage)
4. Add HTTPS enforcement
5. Implement token expiration and refresh logic
6. Add comprehensive error logging and monitoring
7. Add rate limiting to prevent brute force attacks
8. Add CSRF protection
9. Implement session timeout and idle detection
10. Add comprehensive security audit logging
