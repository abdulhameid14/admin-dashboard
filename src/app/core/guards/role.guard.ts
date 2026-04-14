import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models';

@Injectable({
  providedIn: 'root',
})
export class RoleGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const user = this.authService.currentUser();
    if (!user) {
      this.router.navigate(['/dashboard']);
      return false;
    }

    // Check for specific permission requirement
    const requiredPermission = route.data?.['requiresPermission'];
    if (requiredPermission) {
      if (!this.authService.hasPermission(requiredPermission)) {
        this.router.navigate(['/dashboard']);
        return false;
      }
    } else {
      // Check if user can access the route based on role
      const routePath = '/' + route.url.join('/');
      if (!this.authService.canAccessRoute(routePath)) {
        this.router.navigate(['/dashboard']);
        return false;
      }
    }

    return true;
  }
}
