import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router } from '@angular/router';
import { AuthService } from './features/login/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
})
export class App {
  authService = inject(AuthService);
  private router = inject(Router);

  // Public observables for template access
  isAuthenticated$ = this.authService.isAuthenticated$;
  user$ = this.authService.user$;

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
