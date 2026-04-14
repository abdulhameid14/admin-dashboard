import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class PublicGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): boolean {
    const user = this.authService.currentUser();
    if (!user) {
      return true; // Allow access to login page
    }

    // Redirect to dashboard if already logged in
    this.router.navigate(['/dashboard']);
    return false;
  }
}
