import { TestBed } from '@angular/core/testing';
import { MockAuthService } from './mock-auth.service';

describe('MockAuthService', () => {
  let service: MockAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [MockAuthService],
    });
    service = TestBed.inject(MockAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('email validation', () => {
    it('should accept valid email format', (done) => {
      service.authenticate({ email: 'user@example.com', password: 'password123' }).subscribe((response) => {
        expect(response.success).toBeTrue();
        done();
      });
    });

    it('should accept valid email with subdomain', (done) => {
      service.authenticate({ email: 'user@mail.example.co.uk', password: 'password123' }).subscribe((response) => {
        expect(response.success).toBeTrue();
        done();
      });
    });

    it('should reject email without @ symbol', (done) => {
      service.authenticate({ email: 'userexample.com', password: 'password123' }).subscribe((response) => {
        expect(response.success).toBeFalse();
        expect(response.code).toBe('VALIDATION_ERROR');
        done();
      });
    });

    it('should reject email without domain', (done) => {
      service.authenticate({ email: 'user@', password: 'password123' }).subscribe((response) => {
        expect(response.success).toBeFalse();
        done();
      });
    });

    it('should reject empty email', (done) => {
      service.authenticate({ email: '', password: 'password123' }).subscribe((response) => {
        expect(response.success).toBeFalse();
        done();
      });
    });
  });

  describe('password validation', () => {
    it('should accept password with 6 characters', (done) => {
      service.authenticate({ email: 'user@example.com', password: '123456' }).subscribe((response) => {
        expect(response.success).toBeTrue();
        done();
      });
    });

    it('should accept password with more than 6 characters', (done) => {
      service.authenticate({ email: 'user@example.com', password: 'password123456' }).subscribe((response) => {
        expect(response.success).toBeTrue();
        done();
      });
    });

    it('should reject password with less than 6 characters', (done) => {
      service.authenticate({ email: 'user@example.com', password: '12345' }).subscribe((response) => {
        expect(response.success).toBeFalse();
        expect(response.code).toBe('AUTH_FAILED');
        done();
      });
    });

    it('should reject empty password', (done) => {
      service.authenticate({ email: 'user@example.com', password: '' }).subscribe((response) => {
        expect(response.success).toBeFalse();
        done();
      });
    });
  });

  describe('successful authentication', () => {
    it('should return token on successful authentication', (done) => {
      service.authenticate({ email: 'user@example.com', password: 'password123' }).subscribe((response) => {
        expect(response.token).toBeTruthy();
        expect(response.token).toContain('.');
        done();
      });
    });

    it('should return user object on successful authentication', (done) => {
      service.authenticate({ email: 'user@example.com', password: 'password123' }).subscribe((response) => {
        expect(response.user).toBeTruthy();
        expect(response.user?.email).toBe('user@example.com');
        expect(response.user?.id).toBeTruthy();
        done();
      });
    });

    it('should return success code on successful authentication', (done) => {
      service.authenticate({ email: 'user@example.com', password: 'password123' }).subscribe((response) => {
        expect(response.code).toBe('SUCCESS');
        done();
      });
    });

    it('should generate unique IDs for different logins', (done) => {
      let firstUserId: string;

      service.authenticate({ email: 'user@example.com', password: 'password123' }).subscribe((response1) => {
        firstUserId = response1.user!.id;

        service.authenticate({ email: 'user@example.com', password: 'password123' }).subscribe((response2) => {
          expect(response2.user!.id).not.toBe(firstUserId);
          done();
        });
      });
    });
  });

  describe('error responses', () => {
    it('should return error message on invalid email', (done) => {
      service.authenticate({ email: 'invalid', password: 'password123' }).subscribe((response) => {
        expect(response.message).toBeTruthy();
        expect(response.message).toBe('Email format invalid');
        done();
      });
    });

    it('should return error message on short password', (done) => {
      service.authenticate({ email: 'user@example.com', password: '12345' }).subscribe((response) => {
        expect(response.message).toBeTruthy();
        done();
      });
    });
  });
});
