import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../features/login/services/auth.service';

@Component({
  selector: 'app-dashboard-intro',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-8 border-b border-gray-200">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p class="text-gray-600 mb-4">Welcome to your data management dashboard</p>

        @if (user$ | async; as user) {
          <div class="inline-flex items-center px-3 py-2 rounded-lg bg-white border border-gray-200">
            <span class="text-sm text-gray-600">Logged in as:</span>
            <span class="ml-2 font-medium text-gray-900">{{ user.email }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [],
})
export class DashboardIntroComponent {
  private authService = inject(AuthService);
  user$ = this.authService.user$;
}
