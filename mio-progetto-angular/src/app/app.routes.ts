import { Routes } from '@angular/router';
import { AuthGuard } from './features/login/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () =>
      import('./features/login/login.routes').then((m) => m.loginRoutes),
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  },
];
