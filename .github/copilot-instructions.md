<!-- SPECKIT START -->
**Current Feature Plan**: specs/001-user-authentication/plan.md

For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan.

**Key Details**:
- Feature: User Authentication (login, logout, route protection)
- Implementation: Angular 21 standalone-first, mock authentication, localStorage persistence
- Location: src/app/features/login/
- Routes: /login (public), /dashboard (protected), other feature routes (protected)
- Key Files: AuthService, AuthGuard, LoginFormComponent, LoginPageComponent
- Architecture: Feature-based, lazy-loaded routes, Reactive Forms, TailwindCSS
- Testing: Unit tests required for AuthService, AuthGuard, LoginFormComponent, LoginPageComponent
<!-- SPECKIT END -->
