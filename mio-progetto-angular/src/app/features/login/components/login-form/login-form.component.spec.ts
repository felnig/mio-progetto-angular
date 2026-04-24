import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginFormComponent } from './login-form.component';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;
  let mockAuthService: jasmine.SpyObj<AuthService>;
  let mockRouter: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    mockAuthService = jasmine.createSpyObj('AuthService', ['login'], {
      loading$: of(false),
      error$: of(null),
      isAuthenticated$: of(false),
    });
    mockAuthService.login.and.returnValue(
      of({ success: true, token: 'mock-token' })
    );

    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [LoginFormComponent, ReactiveFormsModule],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with empty controls', () => {
    expect(component.loginForm.get('email')?.value).toBe('');
    expect(component.loginForm.get('password')?.value).toBe('');
  });

  it('should mark email as invalid if empty', () => {
    const email = component.loginForm.get('email');
    email?.markAsTouched();
    expect(email?.hasError('required')).toBeTrue();
  });

  it('should mark email as invalid if not email format', () => {
    const email = component.loginForm.get('email');
    email?.setValue('invalid-email');
    expect(email?.hasError('email')).toBeTrue();
  });

  it('should mark password as invalid if empty', () => {
    const password = component.loginForm.get('password');
    password?.markAsTouched();
    expect(password?.hasError('required')).toBeTrue();
  });

  it('should mark password as invalid if less than 6 characters', () => {
    const password = component.loginForm.get('password');
    password?.setValue('12345');
    expect(password?.hasError('minlength')).toBeTrue();
  });

  it('should enable submit button when form is valid', () => {
    component.loginForm.get('email')?.setValue('user@example.com');
    component.loginForm.get('password')?.setValue('password123');

    expect(component.loginForm.valid).toBeTrue();
  });

  it('should disable submit button when form is invalid', () => {
    expect(component.loginForm.valid).toBeFalse();
  });

  it('should call authService.login on form submit', () => {
    component.loginForm.get('email')?.setValue('user@example.com');
    component.loginForm.get('password')?.setValue('password123');

    component.onSubmit();

    expect(mockAuthService.login).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'password123',
    });
  });

  it('should not submit if form is invalid', () => {
    component.onSubmit();
    expect(mockAuthService.login).not.toHaveBeenCalled();
  });

  it('should return correct email error message for required', () => {
    const email = component.loginForm.get('email');
    email?.markAsTouched();
    expect(component.getEmailErrorMessage()).toBe('Email is required');
  });

  it('should return correct email error message for invalid format', () => {
    const email = component.loginForm.get('email');
    email?.setValue('invalid');
    email?.markAsTouched();
    expect(component.getEmailErrorMessage()).toBe(
      'Please enter a valid email address'
    );
  });

  it('should return correct password error message for required', () => {
    const password = component.loginForm.get('password');
    password?.markAsTouched();
    expect(component.getPasswordErrorMessage()).toBe('Password is required');
  });

  it('should return correct password error message for minlength', () => {
    const password = component.loginForm.get('password');
    password?.setValue('12345');
    password?.markAsTouched();
    expect(component.getPasswordErrorMessage()).toBe(
      'Password must be at least 6 characters'
    );
  });

  it('should display auth error message when provided', (done) => {
    component.authError = 'Invalid email or password';
    fixture.detectChanges();

    fixture.whenStable().then(() => {
      const errorElement = fixture.nativeElement.querySelector('.bg-red-50');
      expect(errorElement?.textContent).toContain('Invalid email or password');
      done();
    });
  });
});
