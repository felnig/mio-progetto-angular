import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { MockAuthService } from './mock-auth.service';

describe('AuthService - In-Memory Session Only', () => {
  let service: AuthService;
  let mockAuthService: MockAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthService, MockAuthService],
    });
    service = TestBed.inject(AuthService);
    mockAuthService = TestBed.inject(MockAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('login', () => {
    it('should authenticate with valid credentials', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe((response) => {
        expect(response.success).toBeTrue();
        expect(response.token).toBeTruthy();
        expect(response.user).toBeTruthy();
        done();
      });
    });

    it('should set isAuthenticated to true on successful login', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        service.isAuthenticated$.subscribe((isAuth) => {
          expect(isAuth).toBeTrue();
          done();
        });
      });
    });

    it('should NOT persist token to localStorage', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        // Verify localStorage is NOT used
        const storedToken = localStorage.getItem('auth_token');
        expect(storedToken).toBeNull();
        done();
      });
    });

    it('should update user$ observable on successful login', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        service.user$.subscribe((user) => {
          expect(user).toBeTruthy();
          expect(user?.email).toBe('user@example.com');
          done();
        });
      });
    });

    it('should return error on invalid email format', (done) => {
      const credentials = { email: 'invalid', password: 'password123' };

      service.login(credentials).subscribe((response) => {
        expect(response.success).toBeFalse();
        expect(response.message).toBeTruthy();
        done();
      });
    });

    it('should return error on short password', (done) => {
      const credentials = { email: 'user@example.com', password: '12345' };

      service.login(credentials).subscribe((response) => {
        expect(response.success).toBeFalse();
        done();
      });
    });

    it('should set loading state during login', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };
      const loadingStates: boolean[] = [];

      service.loading$.subscribe((loading) => {
        loadingStates.push(loading);
      });

      service.login(credentials).subscribe(() => {
        // Should have had a loading = true state at some point
        expect(loadingStates).toContain(true);
        done();
      });
    });
  });

  describe('logout', () => {
    it('should clear authentication on logout', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        service.logout();

        service.isAuthenticated$.subscribe((isAuth) => {
          expect(isAuth).toBeFalse();
          done();
        });
      });
    });

    it('should NOT call localStorage.removeItem() on logout', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };
      spyOn(localStorage, 'removeItem');

      service.login(credentials).subscribe(() => {
        service.logout();
        expect(localStorage.removeItem).not.toHaveBeenCalled();
        done();
      });
    });

    it('should clear user on logout', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        service.logout();

        service.user$.subscribe((user) => {
          expect(user).toBeNull();
          done();
        });
      });
    });

    it('should clear error on logout', (done) => {
      service.logout();

      service.error$.subscribe((error) => {
        expect(error).toBeNull();
        done();
      });
    });
  });

  describe('isTokenValid', () => {
    it('should return true for valid in-memory token', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        const isValid = service.isTokenValid();
        expect(isValid).toBeTrue();
        done();
      });
    });

    it('should return false when no in-memory token present', () => {
      const isValid = service.isTokenValid();
      expect(isValid).toBeFalse();
    });

    it('should check in-memory token, not localStorage', () => {
      // Set invalid token in localStorage
      localStorage.setItem('auth_token', 'invalid-token-format');

      // Service should still return false (no in-memory token)
      const isValid = service.isTokenValid();
      expect(isValid).toBeFalse();
    });
  });

  describe('getToken', () => {
    it('should return in-memory token when available', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        const token = service.getToken();
        expect(token).toBeTruthy();
        expect(token).toContain('.');
        done();
      });
    });

    it('should return null when no in-memory token', () => {
      const token = service.getToken();
      expect(token).toBeNull();
    });

    it('should NOT retrieve token from localStorage', () => {
      // Set token in localStorage
      localStorage.setItem('auth_token', 'fake-token-value');

      // Service should return null (no in-memory token)
      const token = service.getToken();
      expect(token).toBeNull();
    });
  });

  describe('in-memory session behavior', () => {
    it('should clear session on page refresh (new AuthService instance)', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        // Verify logged in
        expect(service.isTokenValid()).toBeTrue();

        // Simulate page refresh - new service instance
        const newService = new AuthService(mockAuthService);

        // New instance should start with no token (in-memory session cleared)
        newService.isAuthenticated$.subscribe((isAuth) => {
          expect(isAuth).toBeFalse();
          done();
        });
      });
    });

    it('should NOT recover auth state from localStorage after refresh', (done) => {
      const credentials = { email: 'user@example.com', password: 'password123' };
      spyOn(localStorage, 'getItem').and.returnValue('fake-token');

      service.login(credentials).subscribe(() => {
        // Create new service (simulating page refresh)
        const newService = new AuthService(mockAuthService);

        // Even with localStorage mocked to return a token,
        // the new service should start unauthenticated (in-memory only)
        newService.isAuthenticated$.subscribe((isAuth) => {
          expect(isAuth).toBeFalse();
          done();
        });
      });
    });

    it('should NOT have localStorage calls in normal flow', (done) => {
      spyOn(localStorage, 'getItem');
      spyOn(localStorage, 'setItem');
      spyOn(localStorage, 'removeItem');

      const credentials = { email: 'user@example.com', password: 'password123' };

      service.login(credentials).subscribe(() => {
        service.logout();

        // Verify NO localStorage calls were made
        expect(localStorage.getItem).not.toHaveBeenCalled();
        expect(localStorage.setItem).not.toHaveBeenCalled();
        expect(localStorage.removeItem).not.toHaveBeenCalled();
        done();
      });
    });
  });
});

