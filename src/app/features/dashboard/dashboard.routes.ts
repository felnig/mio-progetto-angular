import { Routes } from '@angular/router';
import { AuthGuard } from '../login/guards/auth.guard';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/dashboard-page.component').then(m => m.DashboardPageComponent),
    canActivate: [AuthGuard]
  }
];
