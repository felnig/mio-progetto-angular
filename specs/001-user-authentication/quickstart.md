# Quickstart: User Authentication

**Created**: 2026-04-23  
**For**: Developers implementing the authentication feature  
**Reference**: [plan.md](plan.md) | [data-model.md](data-model.md) | [research.md](research.md)

---

## Quick Overview

**What**: Complete login system with mock authentication, in-memory session, and route protection  
**Where**: Feature lives in `src/app/features/login/`  
**Key Files**:
- `LoginPageComponent` - Page container (standalone)
- `LoginFormComponent` - Form UI with Reactive Forms (standalone)
- `AuthService` - State management and credentials validation
- `AuthGuard` - Route protection

**Tech Stack**: Angular 21 standalone, Reactive Forms, RxJS BehaviorSubject, TailwindCSS (in-memory session, no localStorage)

---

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
│   ├── auth.service.ts (main service)
│   └── mock-auth.service.ts (mock implementation)
├── guards/
│   └── auth.guard.ts (route protection)
├── models/
│   ├── auth-credentials.model.ts
│   ├── auth-response.model.ts
│   ├── user.model.ts
│   └── auth-state.model.ts
├── login.routes.ts (feature routes)
└── README.md (feature documentation)

src/app/
├── app.routes.ts (add lazy login route here)
└── app.config.ts (if providing AuthService)
```

---

## Key Concepts

### 1. AuthService (State Management)

The single source of truth for authentication state.

**What it does**:
- Manages login/logout operations
- Stores token in-memory; cleared on page refresh
- Provides observable streams for components
- Calls MockAuthService to validate credentials

**Observable Streams**:
```typescript
constructor(private authService: AuthService) {
  this.isAuthenticated$ = this.authService.isAuthenticated$;
  this.user$ = this.authService.user$;
  this.loading$ = this.authService.loading$;
  this.error$ = this.authService.error$;
}
```

**Core Methods**:
```typescript
// In your component
this.authService.login(credentials).subscribe(response => {
  if (response.success) {
    this.router.navigate(['/dashboard']);
  }
});

this.authService.logout();  // Clears token and updates state
```

### 2. AuthGuard (Route Protection)

Protects routes from unauthenticated access.

**What it does**:
- Checks if user has valid token
- Allows navigation if authenticated
- Redirects to /login if not authenticated

**Applied to Routes**:
```typescript
// In app.routes.ts
{
  path: 'dashboard',
  canActivate: [AuthGuard],
  loadChildren: () => import('./features/dashboard/dashboard.routes')
}
```

### 3. Reactive Forms (Form Management)

LoginFormComponent uses Reactive Forms for type-safe form handling.

**Form Structure**:
```typescript
loginForm = this.formBuilder.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(6)]]
});
```

**Validation**:
- Real-time validation as user types
- Error messages shown inline
- Submit button disabled while form invalid
- Disable form during submission

### 4. In-Memory Session Management (Updated 2026-04-24)

Session state is managed entirely in memory using RxJS BehaviorSubject.

**Key Behavior**:
- NO localStorage or sessionStorage persistence
- Session cleared on page refresh
- User must re-authenticate after page reload
- Each browser tab has independent session

**How it works**:
```typescript
// AuthService maintains state in memory only
private authSubject = new BehaviorSubject<AuthState>(initialState);

// Observable streams for components
public auth$ = this.authSubject.asObservable();
public isAuthenticated$ = this.auth$.pipe(map(state => state.isAuthenticated));
```

**Session Lifecycle**:
1. User logs in → AuthState updated in BehaviorSubject
2. User navigates → AuthGuard checks BehaviorSubject state
3. User refreshes page → Component initialization, state lost
4. On refresh → User redirected to /login automatically by guard

---

## Implementation Checklist

### AuthService

- [ ] Create `src/app/features/login/services/auth.service.ts`
- [ ] Define AuthState as BehaviorSubject
- [ ] Create observable streams: auth$, isAuthenticated$, user$, loading$, error$
- [ ] Implement login() method - calls MockAuthService, stores token, updates state
- [ ] Implement logout() method - clears token, resets state
- [ ] Implement getToken() method - retrieves from localStorage
- [ ] Implement isTokenValid() method - checks token exists and valid
- [ ] Add app initializer to load token on startup

### MockAuthService

- [ ] Create `src/app/features/login/services/mock-auth.service.ts`
- [ ] Accept AuthCredentials
- [ ] Validate email format (RFC 5322)
- [ ] Validate password length (6+ chars)
- [ ] Return success AuthResponse with mock JWT token
- [ ] Return error AuthResponse for invalid credentials

### LoginFormComponent

- [ ] Create `src/app/features/login/components/login-form/login-form.component.ts`
- [ ] Mark as standalone component
- [ ] Import ReactiveFormsModule, CommonModule
- [ ] Create FormGroup with email and password controls
- [ ] Implement form validation
- [ ] Add submit handler that calls AuthService.login()
- [ ] Display field-level validation errors
- [ ] Show authentication error messages
- [ ] Disable submit button while loading
- [ ] Emit success/error events to parent

### LoginPageComponent

- [ ] Create `src/app/features/login/pages/login-page.component.ts`
- [ ] Mark as standalone component
- [ ] Import CommonModule, LoginFormComponent
- [ ] Subscribe to AuthService observable streams
- [ ] Handle successful login (navigate to /dashboard)
- [ ] Display loading state
- [ ] Display general error messages

### AuthGuard

- [ ] Create `src/app/features/login/guards/auth.guard.ts`
- [ ] Implement CanActivate interface
- [ ] Check AuthService.isTokenValid()
- [ ] Return true if valid, false if not
- [ ] Redirect to /login on navigation denial
- [ ] Handle observable returns for async operations

### Models

- [ ] Create `src/app/features/login/models/auth-credentials.model.ts`
- [ ] Create `src/app/features/login/models/auth-response.model.ts`
- [ ] Create `src/app/features/login/models/user.model.ts`
- [ ] Create `src/app/features/login/models/auth-state.model.ts`

### Routes

- [ ] Create `src/app/features/login/login.routes.ts` with login page route
- [ ] Update `src/app/app.routes.ts` to lazy-load login feature via loadComponent
- [ ] Update dashboard route with AuthGuard
- [ ] Update other protected routes with AuthGuard

### Styling

- [ ] Use TailwindCSS utility classes for layout
- [ ] Center login form on page
- [ ] Use responsive design (mobile-first)
- [ ] Style form inputs and buttons
- [ ] Style validation error messages
- [ ] Style loading states

### Unit Tests

- [ ] Test AuthService: login, logout, token storage, state updates
- [ ] Test AuthGuard: allow authenticated, deny unauthenticated
- [ ] Test LoginFormComponent: validation, submission, error display
- [ ] Test LoginPageComponent: initialization, navigation on success
- [ ] Mock services and Router in tests
- [ ] No actual localStorage calls in unit tests

### Integration

- [ ] Add AuthService provider to app.config.ts or root injector
- [ ] Add app initializer to load token on startup
- [ ] Test full login flow end-to-end
- [ ] Test route protection and redirects
- [ ] Test logout and session clearing

---

## Typical Component Usage

### LoginPageComponent Template
```html
<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
  @if (loading$ | async) {
    <div class="flex items-center justify-center h-screen">
      <p>Loading...</p>
    </div>
  } @else {
    <app-login-form></app-login-form>
  }
</div>
```

### LoginFormComponent Template
```html
<form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
  <div>
    <label for="email">Email</label>
    <input 
      id="email" 
      formControlName="email" 
      type="email"
      placeholder="Enter your email"
    />
    @if (email.invalid && email.touched) {
      <p class="text-red-500">{{ getEmailErrorMessage() }}</p>
    }
  </div>

  <div>
    <label for="password">Password</label>
    <input 
      id="password" 
      formControlName="password" 
      type="password"
      placeholder="Enter your password"
    />
    @if (password.invalid && password.touched) {
      <p class="text-red-500">{{ getPasswordErrorMessage() }}</p>
    }
  </div>

  @if (error$ | async as error) {
    <p class="text-red-600 font-semibold">{{ error }}</p>
  }

  <button 
    type="submit" 
    [disabled]="loginForm.invalid || (loading$ | async)"
  >
    Login
  </button>
</form>
```

---

## Common Tasks

### Display User Email After Login
```typescript
export class DashboardComponent {
  userEmail$ = this.authService.user$.pipe(
    map(user => user?.email)
  );

  constructor(private authService: AuthService) {}
}
```

### Logout
```typescript
logout() {
  this.authService.logout();
  this.router.navigate(['/login']);
}
```

### Redirect Authenticated Users Away from Login Page
```typescript
// In LoginPageComponent
this.authService.isAuthenticated$.pipe(
  filter(isAuth => isAuth),
  take(1)
).subscribe(() => {
  this.router.navigate(['/dashboard']);
});
```

### Show/Hide Elements Based on Auth Status
```html
@if (isAuthenticated$ | async) {
  <button (click)="logout()">Logout</button>
} @else {
  <a routerLink="/login">Login</a>
}
```

### Access Current User Data
```typescript
export class HeaderComponent {
  user$ = this.authService.user$;

  constructor(private authService: AuthService) {}
}
```

---

## Testing Patterns

### Testing AuthService Login
```typescript
it('should login with valid credentials', (done) => {
  const credentials = { email: 'test@example.com', password: 'password123' };

  authService.login(credentials).subscribe(response => {
    expect(response.success).toBeTrue();
    expect(authService.isTokenValid()).toBeTrue();
    done();
  });
});
```

### Testing AuthGuard
```typescript
it('should allow navigation when authenticated', () => {
  spyOn(authService, 'isTokenValid').and.returnValue(true);

  const result = guard.canActivate(mockRoute, mockState);

  expect(result).toBeTrue();
});
```

### Testing LoginFormComponent
```typescript
it('should disable submit when form invalid', () => {
  component.loginForm.patchValue({ email: 'invalid' });

  expect(component.loginForm.valid).toBeFalse();
});
```

---

## Troubleshooting

**Token not persisting after refresh?**
- Check localStorage key is `'auth_token'`
- Verify AuthService initializer runs on app startup
- Check browser localStorage is not disabled

**Route guard not working?**
- Verify guard is added to route configuration
- Check AuthService.isTokenValid() returns correct value
- Confirm router.navigate('/login') is called

**Form validation not showing?**
- Check validators are added to FormGroup
- Verify template checks form.touched or form.dirty
- Ensure error display template is rendered

**Mock authentication always succeeds?**
- Mock service should validate email format and password length
- Check email matches RFC 5322 pattern
- Verify password is at least 6 characters

---

## Next Steps

1. **Start Implementation**: Begin with models and AuthService
2. **Add Components**: LoginPageComponent and LoginFormComponent
3. **Protect Routes**: Add AuthGuard to existing routes
4. **Test Everything**: Write comprehensive unit tests
5. **Style UI**: Apply TailwindCSS for professional appearance
6. **Verify**: Test full login flow and route protection

---

**Ready to code?** Start with [plan.md](plan.md) for architectural overview, then implement following the checklist above.
