import { Routes } from '@angular/router';

export const loginRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/login-page.component').then((m) => m.LoginPageComponent),
    pathMatch: 'full'
  }
];
