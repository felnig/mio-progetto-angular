# Feature Specification: User Authentication

**Feature Branch**: `001-user-authentication`  
**Created**: 2026-04-23  
**Status**: Draft  
**Input**: Implementare la feature di login per l'applicazione. Un utente non autenticato deve poter accedere a una pagina di login con email e password. Dopo autenticazione valida, l'utente deve essere reindirizzato all'area protetta principale dell'app. Le route protette non devono essere accessibili senza autenticazione. L'utente autenticato deve poter effettuare logout. Devono essere mostrati messaggi di errore chiari per credenziali non valide e per campi form non validi. La sessione utente deve poter sopravvivere al refresh della pagina secondo la strategia scelta dal progetto.

## Clarifications

### Session 2026-04-23

- Q: Should authentication use a real API or mock local authentication? → A: Mock/Local (experimental project)
- Q: Where should session state be stored? → A: In-memory only (no localStorage or sessionStorage persistence)
- Q: What happens on page refresh? → A: User is logged out and redirected to /login
- Q: What is the post-login redirect route? → A: /dashboard
- Q: What are the credential validation rules? → A: Standard email format (RFC 5322) + password minimum 6 characters
- Q: How should HTTP error codes be handled? → A: 401 displays "Invalid email or password" error; 403 redirects to login with optional "session expired" message

## User Scenarios & Testing

### User Story 1 - User Login with Valid Credentials (Priority: P1)

An unauthenticated user navigates to the login page and enters valid email and password credentials, then successfully authenticates and gains access to the protected application.

**Why this priority**: This is the core feature - without successful authentication, the entire system is blocked. This story represents the happy path and primary user journey.

**Independent Test**: Can be fully tested by providing valid credentials and verifying that the user is redirected to the protected area and can access protected resources.

**Acceptance Scenarios**:

1. **Given** a user is on the login page, **When** they enter a valid email and password and click the login button, **Then** they are authenticated and redirected to the main protected area of the application
2. **Given** a user has successfully logged in, **When** they perform a complete page refresh, **Then** their session is cleared, they are logged out, and they are redirected to the login page
3. **Given** a user has successfully logged in, **When** they navigate to the login page via browser back button or direct URL, **Then** they are redirected to the main protected area (while session is active in current page lifetime)

---

### User Story 2 - Form Validation and Error Messages (Priority: P1)

A user entering the login form receives clear, immediate feedback about validation errors and invalid credentials, allowing them to correct their input.

**Why this priority**: User experience is critical - clear error messages reduce confusion and support burden. This is equally important as the happy path.

**Independent Test**: Can be tested independently by entering invalid form data and credentials and verifying appropriate error messages are displayed.

**Acceptance Scenarios**:

1. **Given** a user enters an invalid email format, **When** they attempt to submit the form, **Then** a validation error message is displayed for the email field
2. **Given** a user leaves required fields empty, **When** they attempt to submit the form, **Then** validation error messages are displayed for all empty required fields
3. **Given** a user enters a valid email but wrong password, **When** they click login, **Then** a clear error message is displayed indicating credentials are invalid
4. **Given** a user enters an email that does not exist in the system, **When** they click login, **Then** they see the same error message as for wrong password (security best practice - do not reveal which field is wrong)

---

### User Story 3 - Logout Functionality (Priority: P2)

An authenticated user can securely log out of the application, ending their session and being redirected to the login page.

**Why this priority**: Important for security and user control, but not required to test the core authentication flow. Secondary to successful login.

**Independent Test**: Can be tested independently by logging in, clicking logout, and verifying the user is redirected to login and cannot access protected routes.

**Acceptance Scenarios**:

1. **Given** a user is authenticated and on a protected page, **When** they click the logout button, **Then** they are logged out and redirected to the login page
2. **Given** a user has just logged out, **When** they attempt to navigate directly to a protected route, **Then** they are redirected to the login page
3. **Given** a user has logged out, **When** they use browser back button, **Then** they are not able to access previously protected content

---

### User Story 4 - Route Protection (Priority: P2)

Unauthenticated users cannot directly access protected routes and are automatically redirected to the login page.

**Why this priority**: Critical for security and system integrity, but can be verified as part of broader authentication testing. Secondary implementation priority to core login flow.

**Independent Test**: Can be tested by attempting to navigate directly to protected routes without authentication and verifying redirect to login page.

**Acceptance Scenarios**:

1. **Given** a user is not authenticated, **When** they attempt to navigate directly to a protected route, **Then** they are redirected to the login page
2. **Given** a user is not authenticated, **When** they try to access a protected resource via URL, **Then** no protected content is revealed before redirect
3. **Given** a user is authenticated, **When** they navigate to any protected route, **Then** they can access the content without being redirected to login

---

### Edge Cases

- Page refresh during active login attempt: User is redirected to login page in pre-authenticated state
- User closes and reopens browser: Session is cleared, user must log in again
- User opens multiple tabs/windows: Each tab/window maintains independent in-memory session state
- Tab A logs in, Tab B remains unauthenticated until user logs in separately
- Browser dev tools: Session state is only in memory, not visible in storage tabs
- What happens if user attempts to login with extremely long email or password strings?
- What is the behavior if the authentication service is temporarily unavailable during a login attempt?
- What happens when a user tries to logout multiple times in quick succession?
- Network interruption during page transition: User lands on login (pre-authenticated state lost)

## Requirements

### Functional Requirements

- **FR-001**: System MUST provide a dedicated login page at a public route (`/login`) that is accessible without authentication
- **FR-002**: System MUST accept user credentials via a form with email and password fields
- **FR-003**: System MUST validate email format using standard RFC 5322 format on the login form before submission
- **FR-004**: System MUST validate that password is at least 6 characters long
- **FR-005**: System MUST validate that all required form fields are filled before submission
- **FR-006**: System MUST display field-level validation error messages when form validation fails
- **FR-007**: System MUST use a mock/local authentication service for credentials verification (no real backend API)
- **FR-008**: System MUST display a clear error message "Invalid email or password" when HTTP 401 response is received (authentication failure)
- **FR-009**: System MUST redirect to `/login` with optional "session expired" message when HTTP 403 response is received (authorization/token invalid)
- **FR-010**: System MUST establish a user session upon successful authentication
- **FR-011**: System MUST maintain authentication state in application memory only (no persistence to localStorage or sessionStorage)
- **FR-012**: System MUST redirect authenticated users to `/dashboard` after successful login
- **FR-013**: System MUST prevent unauthenticated users from accessing protected routes
- **FR-014**: System MUST automatically redirect unauthenticated users attempting to access protected routes to the login page
- **FR-015**: System MUST provide a logout function that clears the user session and authentication state from memory
- **FR-016**: System MUST redirect users to `/login` after logout
- **FR-017**: System MUST clear authentication state on page reload/refresh, causing automatic logout and redirect to login
- **FR-018**: System MUST automatically redirect already-authenticated users away from the login page to `/dashboard`
- **FR-019**: System MUST securely handle authentication tokens (avoid storing sensitive data in URL parameters)

### Key Entities

- **User**: Represents an authenticated user with email and password credentials. Attributes: email (unique identifier), password (hashed/encrypted), authentication status, session token
- **Session**: Represents an active authenticated user session. Attributes: user reference, session token, creation timestamp, expiration timestamp
- **AuthenticationToken**: Represents the credential used to maintain authenticated state. Attributes: token value, user reference, expiration time
- **LoginForm**: Represents the login interface. Fields: email input, password input, submit button, error message display area

## Success Criteria

### Measurable Outcomes

- **SC-001**: Users can complete the login process from accessing the login page to being authenticated and redirected to the protected area in under 30 seconds
- **SC-002**: Form validation errors are displayed to users within 500ms of input or form submission attempt
- **SC-003**: 100% of protected routes redirect unauthenticated users to the login page
- **SC-004**: Page refresh clears session state, requiring user to re-authenticate by logging in again
- **SC-005**: Invalid login attempts display clear error messages that do not expose information about whether an email exists in the system
- **SC-006**: 95% of authentication requests complete within 2 seconds
- **SC-007**: All sensitive authentication-related operations are logged for security audit purposes

## Assumptions

- Authentication uses a **mock/local service** for experimental testing (can be replaced with real API later)
- Valid test credentials: any email matching standard RFC 5322 format with password of 6+ characters (mock service accepts all valid formats)
- Session state is stored **in application memory only** and is cleared on page refresh or browser closure
- **No persistence** to localStorage, sessionStorage, or any browser storage mechanism
- Each page load/tab creates independent session state in memory
- The **post-login redirect** destination is `/dashboard`
- HTTP **401 responses** indicate authentication failure (invalid credentials) and trigger error message display
- HTTP **403 responses** indicate authorization failure (token expired/invalid) and trigger redirect to `/login`
- Users can manually clear session by logging out, which clears state from memory
- The application uses **Angular's built-in routing and route guards** for protecting routes
- The login page route is `/login` and is the default redirect destination for unauthenticated users
- Email validation follows standard RFC 5322 format
- Password minimum requirement is 6 characters (no complexity rules for mock authentication)
- Authentication tokens are held in memory and not persisted
- HTTPS would be enforced in production (not required for experimental mock authentication)
