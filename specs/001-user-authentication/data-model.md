# Data Model: User Authentication

**Created**: 2026-04-23  
**Feature**: User Authentication  
**Related Plan**: [plan.md](plan.md)

---

## Core Entities

### User

Represents an authenticated user within the system.

**TypeScript Interface**:
```typescript
export interface User {
  id: string;           // Unique user identifier (UUID)
  email: string;        // User email (RFC 5322 format, unique)
  loginTime: Date;      // Timestamp when user authenticated
}
```

**Attributes**:
- `id`: Non-empty unique identifier
- `email`: Valid email format (validated by backend/mock service)
- `loginTime`: ISO 8601 timestamp of authentication

**Validation Rules**:
- Email must match RFC 5322 format
- ID must be non-empty and unique
- loginTime must be a valid JavaScript Date

**Relationships**:
- User has one active AuthState
- User is created when credentials are validated

---

### AuthCredentials

Represents login credentials provided by the user.

**TypeScript Interface**:
```typescript
export interface AuthCredentials {
  email: string;      // User email address
  password: string;   // User password (plaintext during input)
}
```

**Attributes**:
- `email`: User's email address (will be validated)
- `password`: User's password (plaintext - only handled during input, never stored on client)

**Validation Rules** (Client-side, before submission):
- Email: Required, RFC 5322 format
- Password: Required, minimum 6 characters

**Validation Rules** (Mock Service):
- Email: Must match RFC 5322 format
- Password: Must be at least 6 characters
- Both fields required
- Returns 401 if validation fails

**Usage Flow**:
1. User enters credentials in LoginFormComponent
2. Form validates via Reactive Forms validators
3. On submit, credentials sent to AuthService.login()
4. Service calls MockAuthService
5. Credentials never stored; only token persisted

---

### AuthResponse

Represents the response from authentication attempt.

**TypeScript Interface**:
```typescript
export interface AuthResponse {
  success: boolean;      // Whether authentication succeeded
  token?: string;        // JWT-like token (only if successful)
  user?: User;           // Authenticated user data
  message?: string;      // Error message (only if failed)
  code?: string;         // HTTP-like status code: 'SUCCESS' | 'AUTH_FAILED' | 'VALIDATION_ERROR'
}
```

**Attributes**:
- `success`: Boolean indicating success/failure
- `token`: Authentication token (present on success)
- `user`: User object (present on success)
- `message`: Human-readable message (error on failure)
- `code`: Machine-readable status code

**Possible States**:

| State | success | token | user | message | code |
|-------|---------|-------|------|---------|------|
| Valid login | true | JWT | User | undefined | 'SUCCESS' |
| Invalid credentials | false | undefined | undefined | "Invalid email or password" | 'AUTH_FAILED' |
| Invalid format | false | undefined | undefined | "Email format invalid" | 'VALIDATION_ERROR' |

**Usage Flow**:
1. Mock service receives AuthCredentials
2. Validates format and checks credentials
3. Returns AuthResponse with appropriate fields
4. Component receives response via Observable
5. On success: store token, navigate to dashboard
6. On failure: display message to user

---

### AuthToken (In-Memory Only - Updated 2026-04-24)

Represents the authentication token held in application memory.

**TypeScript Interface**:
```typescript
export interface AuthToken {
  value: string;        // Token string (JWT-like format)
  user: User;           // Associated user data
}
```

**Attributes**:
- `value`: The actual token string
- `user`: User associated with token

**Storage**:
- **IMPORTANT**: Tokens are NOT stored to localStorage or sessionStorage
- Held in memory only via AuthService's BehaviorSubject
- Token exists for duration of page session only
- Lost on page refresh (intentional behavior)

**Lifecycle**:
- Created: On successful login
- Held in: AuthService BehaviorSubject (in memory)
- Checked: By AuthGuard on route navigation
- Cleared: On logout OR page refresh/reload

**Why In-Memory Only?**:
- Explicit requirement: session must clear on page refresh
- Simplifies state management - single source of truth
- No browser storage API error handling needed
- Matches experimental project requirements

---

### AuthState

Represents the complete authentication state of the application.

**TypeScript Interface**:
```typescript
export interface AuthState {
  isAuthenticated: boolean;      // Whether user is currently logged in
  user: User | null;             // Current user (null if not authenticated)
  token: string | null;          // Current authentication token
  loading: boolean;              // Whether authentication is in progress
  error: string | null;          // Error message (null if no error)
}
```

**Attributes**:
- `isAuthenticated`: Simple boolean flag
- `user`: Full User object or null
- `token`: Token string or null
- `loading`: Loading state during async operations
- `error`: Error message or null

**Possible States**:

| Scenario | isAuthenticated | user | token | loading | error |
|----------|-----------------|------|-------|---------|-------|
| Initial/Not logged in | false | null | null | false | null |
| Logging in | false | null | null | true | null |
| Login successful | true | {User} | "abc123" | false | null |
| Login failed | false | null | null | false | "Invalid credentials" |
| Logged out | false | null | null | false | null |
| Page refreshed | false | null | null | false | null |

**Important**: Session state is lost on page refresh. User must re-authenticate.

**State Transitions**:

```
Initial State (Not Authenticated)
    ↓
User clicks "Login" → loading = true
    ↓
Credentials submitted to AuthService
    ├─ Valid: token received → isAuthenticated = true, user set, error = null
    └─ Invalid: error received → isAuthenticated = false, error = message
    ↓
User can navigate or retry
    ↓
User clicks "Logout" → isAuthenticated = false, user = null, token = null
```

**Observable Streams** (provided by AuthService):
```typescript
auth$: Observable<AuthState>;        // Full state changes
isAuthenticated$: Observable<boolean>;  // Only authentication status
user$: Observable<User | null>;      // Only user data
loading$: Observable<boolean>;       // Only loading state
error$: Observable<string | null>;   // Only error state
```

---

### FormState

Represents the state of the login form at any point.

**TypeScript Interface**:
```typescript
export interface FormState {
  valid: boolean;                // Form is valid and can be submitted
  dirty: boolean;                // User has modified the form
  touched: boolean;              // User has interacted with form
  disabled: boolean;             // Form is disabled (e.g., during submission)
  errors: FormErrors;            // Field-level errors
  values: AuthCredentials;       // Current form values
}

export interface FormErrors {
  email?: string;                // Email field errors
  password?: string;             // Password field errors
}
```

**Validation States**:
- `valid`: All validators pass; user can submit
- `invalid`: One or more validators fail; submit button disabled
- `dirty`: User has made changes since form loaded
- `touched`: User has interacted with one or more fields

**Error Messages**:
- "Email is required" - When email left empty
- "Please enter a valid email address" - When format invalid
- "Password is required" - When password left empty
- "Password must be at least 6 characters" - When too short

**Form Validation Flow**:
```
User enters email → Real-time validation → Show/hide error
                ↓
User enters password → Real-time validation → Show/hide error
                ↓
Submit button enabled if both fields valid → User clicks Submit
                ↓
Form disabled, loading = true → API call
                ↓
Response received → Errors shown or navigation
```

---

## Entity Relationships

### Entity Diagram

```
User (authenticated user)
  ├── has one AuthState (current authentication state)
  │   ├── has one AuthToken (in localStorage)
  │   └── has one User (back-reference)
  │
  ├── submits AuthCredentials (login form)
  │   └── receives AuthResponse (from authentication)
  │       └── contains User (if successful)
  │
  └── represented in FormState (login form state)
      └── contains FormErrors (validation errors)
```

### Relationship Descriptions

**AuthCredentials → AuthResponse**:
- User enters credentials in form
- FormState validates credentials client-side
- On submit, credentials sent to AuthService
- AuthService calls MockAuthService
- MockAuthService validates and returns AuthResponse

**AuthResponse → AuthToken + AuthState**:
- Successful AuthResponse contains token and User
- AuthService creates AuthToken object
- Stores AuthToken in localStorage
- Updates AuthState observable stream
- Components subscribe to AuthState updates

**AuthState → FormState**:
- AuthState loading flag disables login form
- AuthState error message displayed above form
- FormState provides user feedback during entry
- Both states work together for complete UX

**AuthToken → LocalStorage**:
- AuthToken serialized to JSON
- Stored in localStorage['auth_token']
- On app init, token read and deserialized
- AuthGuard checks token before route access

---

## State Persistence

### localStorage Schema

**Key**: `'auth_token'`  
**Type**: JSON stringified AuthToken

**Sample Value**:
```json
{
  "value": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6InVzZXJAZXhhbXBsZS5jb20iLCJpZCI6InVzZXItMTIzIn0.signature",
  "expiresAt": 1745234400000,
  "user": {
    "id": "user-123",
    "email": "user@example.com",
    "loginTime": "2026-04-23T10:30:00.000Z"
  }
}
```

**Persistence Behavior**:
- Token persists across page refreshes ✓
- Token persists across browser restarts ✓
- Token persists across tab switches ✓
- Token cleared on logout ✓
- Token cleared on browser cache clear ✓

### Initialization Flow

```
App loads
    ↓
AuthService initializes
    ↓
Check localStorage['auth_token']
    ├─ Token exists and valid → Update AuthState to authenticated
    ├─ Token exists but invalid/expired → Clear token, set to unauthenticated
    └─ No token → Set to unauthenticated
    ↓
Observable streams emit AuthState
    ↓
Components receive state and render appropriately
    ├─ Authenticated: Route guard allows dashboard access
    └─ Not authenticated: Route guard redirects to /login
```

---

## Validation Rules Summary

### Email Validation

**Client-side (LoginFormComponent)**:
```typescript
Validators.required,     // Must not be empty
Validators.email         // Must match email pattern
```

**Pattern**:
- RFC 5322 basic pattern (Angular's built-in validator)
- Typical valid formats: `user@example.com`, `first.last@domain.co.uk`
- Invalid: `user`, `user@`, `@example.com`, `user..name@example.com`

### Password Validation

**Client-side (LoginFormComponent)**:
```typescript
Validators.required,           // Must not be empty
Validators.minLength(6)        // Must be at least 6 characters
```

**Rules**:
- No complexity requirements for mock authentication
- Case-sensitive
- No special character requirements
- Examples: `password`, `123456`, `test123`, `abcdef`

### Server-side Validation (MockAuthService)

**Accepts**:
- Any email matching RFC 5322 format
- Any password with 6+ characters

**Returns**:
- `success: true` with token on valid format
- `success: false` with appropriate error message on validation failure

---

## Migration Path to Real API

When transitioning from mock to real authentication:

1. **Credentials** - Structure remains same, sent to real API endpoint
2. **Response** - Real API returns same AuthResponse structure (or adapter converts)
3. **Token** - Real API provides JWT; stored same way in localStorage
4. **User** - Real API provides User object; stored same way
5. **AuthState** - Same state management, just different data source
6. **FormState** - Form validation may be enhanced with async server validators

**Service Layer Design** ensures minimal changes needed in components and routing.

---

## End of Data Model

✅ All entities, relationships, and state transitions documented.
