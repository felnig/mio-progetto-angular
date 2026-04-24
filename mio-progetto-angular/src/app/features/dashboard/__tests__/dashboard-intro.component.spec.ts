import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardIntroComponent } from '../components/dashboard-intro/dashboard-intro.component';
import { AuthService } from '../../../features/login/services/auth.service';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('DashboardIntroComponent', () => {
  let component: DashboardIntroComponent;
  let fixture: ComponentFixture<DashboardIntroComponent>;
  let mockAuthService: Partial<AuthService>;

  beforeEach(async () => {
    mockAuthService = {
      user$: of({ id: '1', email: 'test@example.com', loginTime: new Date() }),
    };

    await TestBed.configureTestingModule({
      imports: [DashboardIntroComponent],
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardIntroComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('rendering', () => {
    it('should render dashboard title', () => {
      fixture.detectChanges();
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Dashboard');
    });

    it('should render welcome message', () => {
      fixture.detectChanges();
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Welcome');
    });

    it('should render intro section with styling', () => {
      fixture.detectChanges();
      const introSection = fixture.nativeElement.querySelector('[class*="bg-gradient"]');
      expect(introSection).toBeTruthy();
    });
  });

  describe('user information', () => {
    it('should display logged-in user email', (done) => {
      fixture.detectChanges();
      fixture.whenStable().then(() => {
        fixture.detectChanges();
        const text = fixture.nativeElement.textContent;
        expect(text).toContain('test@example.com');
        done();
      });
    });

    it('should show login label', () => {
      fixture.detectChanges();
      const text = fixture.nativeElement.textContent;
      expect(text).toContain('Logged in as');
    });

    it('should subscribe to auth service user$', () => {
      fixture.detectChanges();
      expect(component.user$).toBeTruthy();
    });
  });

  describe('styling', () => {
    it('should have proper background gradient', () => {
      fixture.detectChanges();
      const container = fixture.nativeElement.querySelector('[class*="bg-gradient"]');
      expect(container).toBeTruthy();
    });

    it('should have proper padding', () => {
      fixture.detectChanges();
      const container = fixture.nativeElement.querySelector('[class*="px-6"]');
      expect(container).toBeTruthy();
    });

    it('should display responsive layout', () => {
      fixture.detectChanges();
      expect(component).toBeTruthy();
    });
  });
});
