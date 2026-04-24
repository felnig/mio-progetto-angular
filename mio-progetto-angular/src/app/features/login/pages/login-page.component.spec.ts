import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginPageComponent } from './login-page.component';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('LoginPageComponent', () => {
  let component: LoginPageComponent;
  let fixture: ComponentFixture<LoginPageComponent>;
  let mockAuthService: jasmine.SpyObj<AuthService>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    mockAuthService = jasmine.createSpyObj('AuthService', [], {
      isAuthenticated$: of(false),
      loading$: of(false),
      error$: of(null),
    });

    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [LoginPageComponent],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should redirect to dashboard when user is authenticated', (done) => {
    mockAuthService.isAuthenticated$ = of(true);

    component = new LoginPageComponent(mockAuthService, mockRouter);

    setTimeout(() => {
      expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
      done();
    }, 100);
  });

  it('should display loading state when loading', (done) => {
    mockAuthService.loading$ = of(true);
    component.loading$ = mockAuthService.loading$;
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      const loadingText = fixture.nativeElement.textContent;
      expect(loadingText).toContain('Logging in');
      done();
    });
  });

  it('should display login form when not loading', (done) => {
    mockAuthService.loading$ = of(false);
    component.loading$ = mockAuthService.loading$;
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      const form = fixture.nativeElement.querySelector('app-login-form');
      expect(form).toBeTruthy();
      done();
    });
  });
});
