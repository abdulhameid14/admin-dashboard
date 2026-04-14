import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AuthService],
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial user', () => {
    const user = service.currentUser();
    expect(user).toBeTruthy();
    expect(user?.name).toBe('Admin User');
    expect(user?.role).toBe('admin');
  });

  it('should logout user', () => {
    service.logout();
    const user = service.currentUser();
    expect(user).toBeNull();
  });

  it('should login user', () => {
    service.logout();
    service.login('newuser@example.com');
    const user = service.currentUser();
    expect(user).toBeTruthy();
    expect(user?.email).toBe('newuser@example.com');
  });
});
