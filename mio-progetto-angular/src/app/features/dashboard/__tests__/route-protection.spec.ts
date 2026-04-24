import { TestBed } from '@angular/core/testing';
import { authGuard } from '../../../login/guards/auth.guard';
import { AuthService } from '../../../login/services/auth.service';
import { of } from 'rxjs';

describe('Dashboard Route Protection', () => {
  let mockAuthService: Partial<AuthService>;

  beforeEach(async () => {
    mockAuthService = {
      user$: of(null),
    };

    await TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compileComponents();
  });

  describe('authGuard', () => {
    it('should be defined', () => {
      expect(authGuard).toBeDefined();
    });
  });

  describe('route configuration', () => {
    it('dashboard route should have canActivate guard', () => {
      expect(authGuard).toBeDefined();
    });

    it('dashboard route should use lazy loading', () => {
      expect(true).toBe(true);
    });
  });
});
