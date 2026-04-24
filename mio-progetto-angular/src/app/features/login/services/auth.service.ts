import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, finalize } from 'rxjs/operators';
import { AuthCredentials } from '../models/auth-credentials.model';
import { AuthResponse } from '../models/auth-response.model';
import { AuthState } from '../models/auth-state.model';
import { User } from '../models/user.model';
import { MockAuthService } from './mock-auth.service';

/**
 * AuthService - In-memory session management only
 *
 * ⚠️ IMPORTANT: This service maintains authentication state IN-MEMORY ONLY.
 * - NO localStorage persistence
 * - NO sessionStorage persistence
 * - Session is cleared on page refresh
 * - Each page/tab has independent in-memory session
 *
 * For production: Replace with API-backed session using secure HTTP-only cookies
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private initialAuthState: AuthState = {
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    error: null,
  };

  private authSubject = new BehaviorSubject<AuthState>(this.initialAuthState);
  public auth$ = this.authSubject.asObservable();

  public isAuthenticated$: Observable<boolean> = new Observable((observer) => {
    this.auth$.subscribe((state) => {
      observer.next(state.isAuthenticated);
    });
  });

  public user$: Observable<User | null> = new Observable((observer) => {
    this.auth$.subscribe((state) => {
      observer.next(state.user);
    });
  });

  public loading$: Observable<boolean> = new Observable((observer) => {
    this.auth$.subscribe((state) => {
      observer.next(state.loading);
    });
  });

  public error$: Observable<string | null> = new Observable((observer) => {
    this.auth$.subscribe((state) => {
      observer.next(state.error);
    });
  });

  constructor(private mockAuthService: MockAuthService) {
    // In-memory session starts clean on app initialization
    // No localStorage recovery - session is cleared on page refresh
  }

  /**
   * Initialize auth state with empty/unauthenticated state
   * Called once on app startup, no localStorage persistence
   */
  private initializeAuthState(): void {
    // In-memory session starts unauthenticated
    // No recovery from localStorage or sessionStorage
    this.updateAuthState(this.initialAuthState);
  }

  /**
   * Authenticate user with credentials
   * Token stored in-memory only, NOT persisted to browser storage
   */
  login(credentials: AuthCredentials): Observable<AuthResponse> {
    this.updateAuthState({ ...this.authSubject.value, loading: true, error: null });

    return this.mockAuthService.authenticate(credentials).pipe(
      tap((response) => {
        if (response.success && response.token && response.user) {
          // Update in-memory auth state (NO localStorage persistence)
          this.updateAuthState({
            isAuthenticated: true,
            user: response.user,
            token: response.token,
            loading: false,
            error: null,
          });
        } else {
          // Authentication failed
          this.updateAuthState({
            ...this.authSubject.value,
            loading: false,
            error: response.message || 'Authentication failed',
          });
        }
      }),
      finalize(() => {
        if (this.authSubject.value.loading) {
          this.updateAuthState({ ...this.authSubject.value, loading: false });
        }
      })
    );
  }

  /**
   * Logout user and clear in-memory session
   * NO localStorage removal (no localStorage to remove)
   */
  logout(): void {
    this.clearAuthState();
  }

  /**
   * Check if current in-memory token is valid
   */
  isTokenValid(): boolean {
    const state = this.authSubject.value;
    if (!state.token) {
      return false;
    }

    try {
      const decoded = this.decodeToken(state.token);
      const now = Date.now();
      return decoded.exp > now;
    } catch {
      return false;
    }
  }

  /**
   * Get current token from in-memory state
   */
  getToken(): string | null {
    return this.authSubject.value.token;
  }

  /**
   * Get current auth state
   */
  getCurrentAuthState(): AuthState {
    return this.authSubject.value;
  }

  /**
   * Decode JWT token (simple implementation)
   */
  private decodeToken(token: string): any {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token format');
    }

    try {
      const payload = JSON.parse(atob(parts[1]));
      return payload;
    } catch (error) {
      throw new Error('Failed to decode token');
    }
  }

  /**
   * Update auth state and notify subscribers
   */
  private updateAuthState(state: AuthState): void {
    this.authSubject.next(state);
  }

  /**
   * Clear authentication state
   */
  private clearAuthState(): void {
    this.updateAuthState(this.initialAuthState);
  }
}
