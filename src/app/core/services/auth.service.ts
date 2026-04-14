import { Injectable, signal, Signal } from '@angular/core';
import { User, UserRole } from '../models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSignal = signal<User | null>(null);

  currentUser: Signal<User | null> = this.currentUserSignal.asReadonly();

  // Role-based access control
  hasRole(requiredRole: UserRole): boolean {
    const user = this.currentUser();
    if (!user) return false;

    const roleHierarchy: Record<UserRole, number> = {
      user: 1,
      manager: 2,
      admin: 3,
    };

    return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
  }

  hasPermission(permission: string): boolean {
    const user = this.currentUser();
    if (!user || !user.permissions) return false;

    return user.permissions.includes(permission);
  }

  canAccessRoute(route: string): boolean {
    const user = this.currentUser();
    if (!user) return false;

    // Define route permissions
    const routePermissions: Record<string, { roles: UserRole[]; permissions?: string[] }> = {
      '/dashboard': { roles: ['user', 'manager', 'admin'] },
      '/orders': { roles: ['user', 'manager', 'admin'] },
      '/reports': { roles: ['manager', 'admin'] },
      '/settings': { roles: ['admin'] },
      '/users': { roles: ['admin'], permissions: ['manage_users'] },
    };

    const routeConfig = routePermissions[route];
    if (!routeConfig) return true; // Public route

    // Check role access
    if (!routeConfig.roles.some(role => this.hasRole(role))) {
      return false;
    }

    // Check permission access
    if (routeConfig.permissions && !routeConfig.permissions.some(perm => this.hasPermission(perm))) {
      return false;
    }

    return true;
  }

  switchRole(role: UserRole): void {
    const user = this.currentUser();
    if (!user) return;

    const rolePermissions: Record<UserRole, string[]> = {
      user: ['read'],
      manager: ['read', 'write'],
      admin: ['read', 'write', 'delete', 'manage_users'],
    };

    this.currentUserSignal.set({
      ...user,
      role,
      permissions: rolePermissions[role],
    });
  }

  logout(): void {
    this.currentUserSignal.set(null);
  }

  login(email: string, role: UserRole = 'user'): void {
    const rolePermissions: Record<UserRole, string[]> = {
      user: ['read'],
      manager: ['read', 'write'],
      admin: ['read', 'write', 'delete', 'manage_users'],
    };

    this.currentUserSignal.set({
      id: '1',
      name: role === 'admin' ? 'Admin User' : role === 'manager' ? 'Manager User' : 'Regular User',
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}`,
      role,
      permissions: rolePermissions[role],
    });
  }
}
