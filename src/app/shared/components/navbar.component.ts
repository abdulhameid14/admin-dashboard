import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from '../../core/services';
import { RoleSwitcherComponent } from './role-switcher.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
    MatTooltipModule,
    RoleSwitcherComponent,
  ],
  template: `
    <header class="navbar">
      <div class="navbar-content">
        <div class="navbar-left">
          <div class="search-box">
            <mat-icon>search</mat-icon>
            <input type="text" placeholder="Search..." />
          </div>
        </div>

        <div class="navbar-right">
          <button mat-icon-button class="notification-btn" matTooltip="Notifications">
            <mat-icon>notifications</mat-icon>
            <span class="badge">3</span>
          </button>

          <app-role-switcher matTooltip="Switch user role (for testing)"></app-role-switcher>

          <div [matMenuTriggerFor]="menu" class="user-profile">
            <img [src]="currentUser()?.avatar" alt="User" />
            <span class="username" *ngIf="currentUser()">{{ currentUser()?.name }}</span>
            <mat-icon>expand_more</mat-icon>
          </div>

          <mat-menu #menu="matMenu">
            <button mat-menu-item>
              <mat-icon>person</mat-icon>
              <span>Profile</span>
            </button>
            <button mat-menu-item>
              <mat-icon>settings</mat-icon>
              <span>Settings</span>
            </button>
            <mat-divider></mat-divider>
            <button mat-menu-item (click)="onLogout()">
              <mat-icon>logout</mat-icon>
              <span>Logout</span>
            </button>
          </mat-menu>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .navbar {
      background: #ffffff;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
      height: 80px;
      position: sticky;
      top: 0;
      z-index: 90;
      border-bottom: 1px solid #e5e7eb;
    }

    .navbar-content {
      height: 100%;
      padding: 0 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 100%;
      margin-left: 280px;
      transition: margin-left 0.3s ease;
    }

    .navbar-left {
      flex: 1;
      display: flex;
      align-items: center;
    }

    .search-box {
      display: flex;
      align-items: center;
      background-color: #f8fafc;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 12px 16px;
      width: 100%;
      max-width: 400px;
      gap: 12px;
      transition: all 0.2s ease;
    }

    .search-box:focus-within {
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    input {
      border: none;
      background: none;
      outline: none;
      flex: 1;
      font-size: 14px;
      color: #1f2937;
    }

    input::placeholder {
      color: #9ca3af;
    }

    .navbar-left mat-icon {
      color: #9ca3af;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .navbar-right {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .notification-btn {
      position: relative;
      color: #6b7280;
    }

    .notification-btn:hover {
      background-color: #f3f4f6;
    }

    .badge {
      position: absolute;
      top: 6px;
      right: 6px;
      background-color: #ef4444;
      color: white;
      border-radius: 50%;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 10px;
      font-weight: 600;
    }

    .user-profile {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      padding: 8px 12px;
      border-radius: 12px;
      transition: background-color 0.2s;
    }

    .user-profile:hover {
      background-color: #f3f4f6;
    }

    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 2px solid #e5e7eb;
    }

    .username {
      font-size: 14px;
      color: #1f2937;
      font-weight: 500;
      max-width: 120px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .user-profile mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: #6b7280;
    }

    @media (max-width: 1024px) {
      .navbar-content {
        margin-left: 0;
        padding: 0 24px;
      }

      .search-box {
        max-width: 300px;
      }
    }

    @media (max-width: 768px) {
      .navbar-content {
        padding: 0 16px;
      }

      .search-box {
        max-width: 200px;
      }

      .username {
        display: none;
      }

      .navbar-right {
        gap: 16px;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  currentUser = this.authService.currentUser;

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
