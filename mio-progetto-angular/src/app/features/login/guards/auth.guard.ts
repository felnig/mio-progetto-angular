import { inject, Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Functional guard (Angular 14+ recommended pattern).
 * Used in route definitions: canActivate: [authGuard]
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isTokenValid()) {
    return true;
  }
  return router.createUrlTree(['/login']);
};

/**
 * Class-based guard kept for unit-test compatibility.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthGuard {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate: CanActivateFn = () => {
    const isTokenValid = this.authService.isTokenValid();

    if (isTokenValid) {
      return true;
    } else {
      this.router.navigate(['/login']);
      return false;
    }
  };
}
