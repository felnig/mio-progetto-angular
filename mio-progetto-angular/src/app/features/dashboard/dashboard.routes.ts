import { Route } from '@angular/router';
import { AuthGuard } from '../login/guards/auth.guard';
import { DashboardPageComponent } from './pages/dashboard-page.component';

export const DASHBOARD_ROUTES: Route[] = [
  {
    path: '',
    component: DashboardPageComponent,
    canActivate: [AuthGuard],
  },
];
