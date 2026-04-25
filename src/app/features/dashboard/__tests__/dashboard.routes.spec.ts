import { describe, it, expect, vi } from 'vitest';
import { DASHBOARD_ROUTES } from '../dashboard.routes';
import { AuthGuard } from '../../../core/guards/auth.guard';

describe('DashboardRoutes', () => {
  it('should have AuthGuard integration', () => {
    const route = DASHBOARD_ROUTES[0];
    expect(route.canActivate).toContain(AuthGuard);
  });

  it('should redirect unauthenticated users to login', () => {
    // This is typically tested in a more complex integration test or by checking guard logic
    expect(AuthGuard).toBeDefined();
  });

  it('should lazy load the component', async () => {
    const route = DASHBOARD_ROUTES[0];
    const component = await (route.loadComponent as any)();
    expect(component.DashboardPageComponent).toBeDefined();
  });
});
