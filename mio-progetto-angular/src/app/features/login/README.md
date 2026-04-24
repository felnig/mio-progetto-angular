# Login Feature

Authentication feature for the Angular application using mock/local credentials and in-memory session storage.

## Overview

This feature provides:
- User login with email and password validation
- Mock authentication service with credential validation
- In-memory session storage (cleared on page refresh)
- Route protection for authenticated users
- Comprehensive error handling and user feedback

## Key Components

### Services

- **AuthService**: Main authentication state management using RxJS BehaviorSubject
  - `login(credentials)`: Authenticate user with credentials
  - `logout()`: Clear session and authentication state
  - `isTokenValid()`: Check if authentication token is valid
  - Observable streams: `auth$`, `isAuthenticated$`, `user$`, `loading$`, `error$`

- **MockAuthService**: Mock credential validation
  - `authenticate(credentials)`: Validate email (RFC 5322) and password (6+ chars)
  - `generateMockToken(user)`: Create mock JWT-like token
  - Returns AuthResponse with success/token/user or error/message/code

### Components

- **LoginPageComponent**: Page container and orchestration
  - Manages loading state and navigation
  - Redirects authenticated users to /dashboard
  - Renders LoginFormComponent

- **LoginFormComponent**: Login form with Reactive Forms
  - Email and password input fields
  - Real-time validation with error messages
  - Submit button with loading state
  - Field-level error message display

### Guards

- **AuthGuard**: Route protection guard
  - `canActivate()`: Check if user has valid in-memory session token
  - Redirect unauthenticated users to /login

## Session Management

**Strategy**: In-memory only (no localStorage or sessionStorage persistence)

- Session state stored in BehaviorSubject within AuthService
- Session cleared on page refresh (user must re-authenticate)
- Each page/tab maintains independent in-memory session
- Multiple tabs/windows are independent

## File Structure

```
src/app/features/login/
├── pages/
│   └── login-page.component.ts
├── components/
│   └── login-form/
│       ├── login-form.component.ts
│       ├── login-form.component.html
│       └── login-form.component.scss
├── services/
│   ├── auth.service.ts
│   ├── auth.service.spec.ts
│   ├── mock-auth.service.ts
│   └── mock-auth.service.spec.ts
├── guards/
│   ├── auth.guard.ts
│   └── auth.guard.spec.ts
├── models/
│   ├── auth-credentials.model.ts
│   ├── auth-response.model.ts
│   ├── user.model.ts
│   └── auth-state.model.ts
├── login.routes.ts
└── README.md
```

## Usage

### Setup

Import the login routes in your app configuration:

```typescript
import { LOGIN_ROUTES } from './features/login/login.routes';
import { AuthGuard } from './features/login/guards/auth.guard';

// In app.routes.ts
export const routes: Routes = [
  { path: 'login', loadChildren: () => LOGIN_ROUTES },
  { path: 'dashboard', canActivate: [AuthGuard], loadComponent: ... },
  // ... other routes
];
```

### Authenticate User

```typescript
constructor(private authService: AuthService) {}

login(credentials: AuthCredentials) {
  this.authService.login(credentials).subscribe({
    next: (response) => {
      if (response.success) {
        // User authenticated, redirect handled by component
      }
    }
  });
}
```

### Check Authentication Status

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
