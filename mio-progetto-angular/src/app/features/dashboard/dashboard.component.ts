import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../login/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex h-screen items-center justify-center bg-gray-50">
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-8 w-full sm:w-96 text-center">
        <div class="mb-4">
          <div class="mx-auto h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-3">
            <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h1 class="text-xl font-semibold text-gray-900">Welcome back</h1>
          @if (user$ | async; as user) {
            <p class="mt-1 text-sm text-gray-500">{{ user.email }}</p>
          }
        </div>
        <p class="text-xs text-gray-400 mt-4">You are authenticated. Session is in-memory only.</p>
      </div>
    </div>
  `,
})
export class DashboardComponent {
  private authService = inject(AuthService);
  user$ = this.authService.user$;
}
