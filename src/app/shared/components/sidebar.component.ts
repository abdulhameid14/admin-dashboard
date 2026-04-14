import { Component, signal, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { AuthService } from '../../core/services/auth.service';

interface SidebarItem {
  icon: string;
  label: string;
  route: string;
  requiredPermission?: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatIconModule, MatButtonModule, MatTooltipModule],
  template: `
    <nav class="sidebar" [class.collapsed]="isCollapsed()" [@sidebarAnimation]="isCollapsed() ? 'collapsed' : 'expanded'">
      <div class="logo-section">
        <button mat-icon-button (click)="toggleCollapse()" class="toggle-btn">
          <mat-icon>{{ isCollapsed() ? 'menu_open' : 'menu_close' }}</mat-icon>
        </button>
        <span class="logo-text" *ngIf="!isCollapsed()">Dashboard</span>
      </div>

      <ul class="nav-menu">
        <li *ngFor="let item of visibleNavItems(); trackBy: trackByRoute">
          <a [routerLink]="item.route" routerLinkActive="active"
             [matTooltip]="item.label"
             [matTooltipPosition]="isCollapsed() ? 'right' : 'above'">
            <mat-icon>{{ item.icon }}</mat-icon>
            <span class="nav-label" *ngIf="!isCollapsed()">{{ item.label }}</span>
          </a>
        </li>
      </ul>

      <div class="nav-footer" *ngIf="!isCollapsed()">
        <div class="user-info">
          <span class="user-role">{{ currentUserRole() }}</span>
        </div>
        <button mat-stroked-button class="logout-btn" (click)="logout()">
          <mat-icon>logout</mat-icon>
          Logout
        </button>
      </div>
    </nav>
  `,
  animations: [
    trigger('sidebarAnimation', [
      state('expanded', style({
        width: '280px'
      })),
      state('collapsed', style({
        width: '80px'
      })),
      transition('expanded <=> collapsed', [
        animate('0.3s cubic-bezier(0.4, 0, 0.2, 1)')
      ])
    ])
  ],
  styles: [`
    .sidebar {
      width: 280px;
      height: 100vh;
      background: #ffffff;
      color: #1f2937;
      display: flex;
      flex-direction: column;
      position: fixed;
      left: 0;
      top: 0;
      z-index: 100;
      transition: width 0.3s ease;
      box-shadow: 0 0 20px rgba(0, 0, 0, 0.08);
      border-right: 1px solid #e5e7eb;
    }

    .sidebar.collapsed {
      width: 80px;
    }

    .sidebar.collapsed .logo-text {
      display: none;
    }

    .sidebar.collapsed .nav-label {
      display: none;
    }

    .sidebar.collapsed .nav-footer {
      display: none;
    }

    .sidebar.collapsed mat-icon {
      margin-right: 0;
    }

    .logo-section {
      padding: 24px 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      border-bottom: 1px solid #e5e7eb;
      background: #f8fafc;
    }

    .toggle-btn {
      color: #6b7280;
    }

    .toggle-btn:hover {
      background-color: #f3f4f6;
    }

    .logo-text {
      font-size: 20px;
      font-weight: 700;
      flex: 1;
      color: #1f2937;
      letter-spacing: -0.5px;
    }

    .nav-menu {
      list-style: none;
      padding: 16px 0;
      flex: 1;
      overflow-y: auto;
    }

    .nav-menu li {
      margin: 0;
    }

    .nav-menu a {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 20px;
      color: #6b7280;
      text-decoration: none;
      transition: all 0.2s ease;
      border-left: 3px solid transparent;
      margin: 2px 8px;
      border-radius: 8px;
    }

    .nav-menu a:hover {
      background-color: #f3f4f6;
      color: #1f2937;
      border-left-color: #3b82f6;
    }

    .nav-menu a.active {
      background-color: #eff6ff;
      border-left-color: #3b82f6;
      color: #1d4ed8;
      font-weight: 500;
    }

    .nav-menu mat-icon {
      width: 20px;
      height: 20px;
      margin-right: 0;
    }

    .nav-label {
      font-size: 14px;
      font-weight: 500;
    }

    .nav-footer {
      padding: 20px;
      border-top: 1px solid #e5e7eb;
      background: #f8fafc;
    }

    .user-info {
      margin-bottom: 12px;
      padding: 8px 0;
    }

    .user-role {
      font-size: 12px;
      color: #9ca3af;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .logout-btn {
      width: 100%;
      color: #dc2626;
      border-color: #fecaca;
    }

    .logout-btn:hover {
      background-color: #fef2f2;
      border-color: #dc2626;
    }

    @media (max-width: 768px) {
      .sidebar {
        width: 80px;
      }

      .sidebar .logo-text,
      .sidebar .nav-label,
      .sidebar .nav-footer {
        display: none;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isCollapsed = signal(false);

  allNavItems: SidebarItem[] = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'shopping_cart', label: 'Orders', route: '/orders' },
    { icon: 'inventory_2', label: 'Items', route: '/items' },
    { icon: 'swap_horiz', label: 'Transactions', route: '/transactions' },
    { icon: 'analytics', label: 'Reports', route: '/reports', requiredPermission: 'view_reports' },
    { icon: 'mail', label: 'Messages', route: '/messages' },
    { icon: 'help', label: 'Support', route: '/support' },
    { icon: 'settings', label: 'Settings', route: '/settings', requiredPermission: 'manage_settings' },
    { icon: 'people', label: 'Users', route: '/users', requiredPermission: 'manage_users' },
  ];

  visibleNavItems = computed(() => {
    return this.allNavItems.filter(item => {
      if (!item.requiredPermission) {
        return true;
      }
      return this.authService.hasPermission(item.requiredPermission);
    });
  });

  currentUserRole = computed(() => {
    const user = this.authService.currentUser();
    return user?.role?.toUpperCase() || 'USER';
  });

  toggleCollapse(): void {
    this.isCollapsed.update((v) => !v);
  }

  trackByRoute(index: number, item: SidebarItem): string {
    return item.route;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
