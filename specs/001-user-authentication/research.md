# Research & Design Decisions: User Authentication

**Created**: 2026-04-23  
**Feature**: User Authentication  
**Related Plan**: [plan.md](plan.md)

---

## Authentication Strategy

### Research Question
Should the authentication system use a real backend API or mock/local authentication?

### Decision
**Mock/Local Authentication** - In-memory service with client-side validation

### Rationale
- Experimental project context requires rapid iteration without backend infrastructure
- Mock service allows frontend development to proceed independently
- Easily replaceable with real API by updating service implementation
- Eliminates network latency for testing and development

### Implementation
- Standalone mock authentication service in `features/login/services/mock-auth.service.ts`
- Validates email format (RFC 5322) and password length (6+ chars)
- Returns mock JWT-like token on valid credentials
- Returns error on invalid credentials
- Maintains in-memory user registry for experimental use

### Migration Path
When real API is needed:
1. Create `auth-api.service.ts` implementing same IAuthService interface
2. Update AuthService to inject the real service
3. No component changes needed

---

## Session Persistence Strategy

### Research Question
How should authentication state persist across page refreshes and browser restarts?

### Decision (UPDATED 2026-04-24)
**In-Memory Session Storage Only** - State cleared on page refresh

### Rationale
- Explicit requirement: session must NOT persist to localStorage or sessionStorage
- Simplifies state management - single BehaviorSubject as source of truth
- Eliminates browser storage API error handling complexity
- Security: Session state not visible in browser storage tabs
- Each page/tab maintains independent in-memory session
- Users must re-authenticate after page refresh (intentional behavior)

### Previous Decision (Superseded)
Previous plan used localStorage persistence. This has been explicitly changed per specification update.

### Implementation
- AuthService maintains private BehaviorSubject<AuthState>
- Public observable streams: auth$, isAuthenticated$, user$, loading$, error$
- NO localStorage.getItem(), setItem(), or removeItem() calls
- Session automatically cleared on component destruction or page unload
- AuthGuard checks in-memory state and redirects to /login if invalid

### Key Points (Updated)
- Session state stored in BehaviorSubject ONLY (in-memory)
- NO persistent storage to localStorage or sessionStorage
- AuthService initializes with clean/empty AuthState on app startup
- Guard validates in-memory token before allowing route access
- Token cleared on logout or page refresh
- Each page reload requires re-authentication

### Security Considerations (for Experimental Project)
- Production would require HTTPS and secure token handling
- Tokens would have expiration time
- For mock authentication, token is non-sensitive identifier
- In-memory storage is appropriate for experimental/demo applications
- Real API would need backend session validation

---

## Post-Login Redirect Route

### Research Question
What route should users be redirected to after successful login?

### Decision
**/dashboard** - Clear separation between public and protected areas

### Rationale
- Dashboard is a conventional landing page for authenticated users
- Provides clear mental model: login → dashboard means authenticated
- Separate route from login indicates different context (public vs. protected)
- Allows for future "home" dashboard with personalized content

### Assumptions
- Dashboard route exists or will be created in features structure
- Dashboard is a top-level feature route with lazy loading

---

## Form Validation Rules

### Research Question
What are the exact email and password validation requirements?

### Decision
- **Email**: RFC 5322 standard format (Angular's built-in email validator)
- **Password**: Minimum 6 characters (no complexity requirements for mock auth)

### Rationale
- RFC 5322 provides robust email validation without being overly restrictive
- 6 character minimum is practical for experimental project (low friction)
- Angular's Validators.email is battle-tested and covers common cases
- Mock service accepts all valid format combinations

### Validation Logic
```typescript
email: ['', [Validators.required, Validators.email]],
password: ['', [Validators.required, Validators.minLength(6)]]
```

### Field-Level Error Messages
- Email required: "Email is required"
- Email invalid format: "Please enter a valid email address"
- Password required: "Password is required"
- Password too short: "Password must be at least 6 characters"

---

## HTTP Error Handling (401 vs 403)

### Research Question
How should different HTTP error codes be handled during authentication?

### Decision
- **HTTP 401** (Unauthorized): Authentication failure → display error message
- **HTTP 403** (Forbidden): Authorization failure (expired token) → redirect to login

### Rationale
- 401 = "you didn't authenticate properly" → user needs to re-enter credentials
- 403 = "you were authenticated but don't have permission" → session likely expired
- Clear semantic distinction guides user behavior
- Matches REST API conventions

### Implementation
Mock Service Returns:
- 200 + token on successful login
- 401 + error message on invalid credentials
- Guard checks token validity and redirects on 403 (token expired)

### User Experience
1. Invalid credentials → see "Invalid email or password" message → can retry
2. Token expired during session → automatically redirected to login → see "Session expired" message
3. Multiple 401 errors → feedback helps debug input issues
4. 403 handling → graceful recovery without user confusion

---

## Route Protection Pattern

### Research Question
How should protected routes be secured in Angular?

### Decision
**CanActivate Route Guard** - Check token validity before allowing route access

### Rationale
- Standard Angular pattern for route protection
- Declarative in route configuration
- Can be applied to multiple routes consistently
- Works with lazy-loaded routes

### Implementation Flow
1. User navigates to protected route
2. AuthGuard.canActivate() is called
3. Guard checks localStorage for valid token
4. Token valid → Allow navigation
5. Token invalid/missing → Redirect to `/login`

### Guard Responsibilities
```typescript
canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | Observable<boolean> {
  if (this.authService.isTokenValid()) {
    return true;
  } else {
    this.router.navigate(['/login']);
    return false;
  }
}
```

---

## Reactive Forms Pattern

### Research Question
How should the login form be implemented in Angular 21?

### Decision
**Reactive Forms (FormBuilder API)** - Typed, testable, powerful approach

### Rationale
- Reactive approach aligns with Angular 21 standalone-first patterns
- FormBuilder provides strong typing and programmatic control
- Easier to test than template-driven forms
- Supports async validators for future API integration
- Clear form state management

### Implementation
```typescript
export class LoginFormComponent implements OnInit {
  loginForm: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe(...);
    }
  }
}
```

### Error Display
- Field-level errors shown inline as user types
- Authentication errors (401) shown above form after submission
- Validators run on blur and change for good UX

---

## State Management Approach

### Research Question
How should authentication state be managed across the application?

### Decision
**RxJS Observables in AuthService** - Simple, reactive, no external state library needed

### Rationale
- AuthService acts as single source of truth
- Observable streams allow any component to subscribe to auth state
- No Redux/NgRx overhead for experimental project
- Scales well as project grows

### Streams Provided by AuthService
```typescript
auth$: Observable<AuthState>;        // Full auth state
isAuthenticated$: Observable<boolean>;  // Simplified boolean
user$: Observable<User | null>;         // Current user
loading$: Observable<boolean>;          // Loading state
error$: Observable<string | null>;      // Error messages
```

### Component Usage
```typescript
export class LoginPageComponent {
  constructor(private authService: AuthService) {}

  isAuthenticated$ = this.authService.isAuthenticated$;
  error$ = this.authService.error$;
  loading$ = this.authService.loading$;
}
```

---

## Standalone Components Architecture

### Research Question
How should components be structured in Angular 21 standalone-first approach?

### Decision
**All authentication components are standalone** - LoginPageComponent, LoginFormComponent

### Rationale
- Aligns with constitution principle: "Angular 21 Standalone First"
- No NgModule boilerplate required
- Clear dependency declaration via imports array
- Improves tree-shaking and bundle size

### Component Declaration
```typescript
@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss']
})
export class LoginFormComponent { }
```

---

## Testing Strategy

### Research Question
What testing approach ensures comprehensive coverage for authentication?

### Decision
**Unit tests with TestBed for services and components** - Comprehensive coverage per constitution requirements

### Test Suites Required
1. **AuthService Tests**: login(), logout(), token persistence, state streams
2. **AuthGuard Tests**: canActivate() with valid/invalid tokens, navigation
3. **LoginFormComponent Tests**: form validation, submission, error display
4. **LoginPageComponent Tests**: initialization, navigation on login success

### Mock Strategy
- Mock AuthService in LoginPageComponent tests
- Mock Router in AuthGuard tests
- Mock localStorage in AuthService tests
- No real HTTP calls in unit tests

### Sample Test Structure
```typescript
describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should login with valid credentials', (done) => {
    service.login({ email: 'test@example.com', password: 'password123' })
      .subscribe(response => {
        expect(response.success).toBeTrue();
        expect(service.isTokenValid()).toBeTrue();
        done();
      });
  });
});
```

---

## Styling Approach

### Research Question
How should the login interface be styled?

### Decision
**TailwindCSS utility classes** - Primary styling with optional scoped styles for complex patterns

### Rationale
- Aligns with constitution: "TailwindCSS as the Primary Styling System"
- Utility-first approach enables rapid development
- Consistent with project design system
- Minimal CSS file size

### Example Structure
```html
<div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
  <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
    <!-- Login form content -->
  </div>
</div>
```

---

## Next Steps

✅ Research complete. All design decisions documented and justified.

→ Proceed to implementation planning with detailed data model and quick-start guide.
