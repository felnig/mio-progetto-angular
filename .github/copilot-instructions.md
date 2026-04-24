<!-- SPECKIT START -->
**Current Feature Plan**: specs/001-user-authentication/plan.md

For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan.

**Key Details**:
- Feature: User Authentication (login, logout, route protection) with UI/UX enhancements
- Implementation: Angular 21 standalone-first, mock authentication, in-memory session (no localStorage), TailwindCSS responsive design
- Location: src/app/features/login/
- Routes: /login (public, centered responsive), /dashboard (protected), other feature routes (protected)
- UI: Centered login card (full-width mobile, fixed width sm+), navbar with user email + logout, WCAG 2.1 AA accessibility
- Key Files: AuthService (Signals), AuthGuard, LoginFormComponent (reactive form), LoginPageComponent (orchestrator), root AppComponent (shell)
- Architecture: Feature-based, lazy-loaded routes, Reactive Forms, TailwindCSS utilities, no component CSS
- Testing: 20+ unit tests required (AuthService, AuthGuard, LoginFormComponent, LoginPageComponent, accessibility)
- Session: In-memory only, cleared on page refresh; "Remember me" checkbox UI-only (non-functional)
<!-- SPECKIT END -->
