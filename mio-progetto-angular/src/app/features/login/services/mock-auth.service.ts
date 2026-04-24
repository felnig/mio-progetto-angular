import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { AuthCredentials } from '../models/auth-credentials.model';
import { AuthResponse } from '../models/auth-response.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class MockAuthService {
  private mockUsers: Map<string, string> = new Map([
    ['user@example.com', 'password123'],
    ['test@test.com', 'test1234'],
  ]);

  authenticate(credentials: AuthCredentials): Observable<AuthResponse> {
    // Validate email format (RFC 5322 basic pattern)
    if (!this.isValidEmail(credentials.email)) {
      return of({
        success: false,
        message: 'Email format invalid',
        code: 'VALIDATION_ERROR',
      });
    }

    // Validate password length (6+ chars)
    if (!credentials.password || credentials.password.length < 6) {
      return of({
        success: false,
        message: 'Invalid email or password',
        code: 'AUTH_FAILED',
      });
    }

    // Simulate valid login for any email/password with correct format
    // In real app, this would check actual credentials
    const user: User = {
      id: `user-${Math.random().toString(36).substr(2, 9)}`,
      email: credentials.email,
      loginTime: new Date(),
    };

    const token = this.generateMockToken(user);

    return of({
      success: true,
      token,
      user,
      code: 'SUCCESS',
    });
  }

  private isValidEmail(email: string): boolean {
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private generateMockToken(user: User): string {
    // Generate a simple mock JWT-like token
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(
      JSON.stringify({
        email: user.email,
        id: user.id,
        iat: Date.now(),
        exp: Date.now() + 86400000, // 24 hours
      })
    );
    const signature = btoa('mock-signature');
    return `${header}.${payload}.${signature}`;
  }
}
