import { Component, inject, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models';

@Component({
  selector: 'app-role-switcher',
  standalone: true,
  imports: [CommonModule, MatMenuModule, MatButtonModule, MatIconModule, MatBadgeModule],
  template: `
    <button mat-icon-button [matMenuTriggerFor]="roleMenu" [matBadge]="currentRole()" matBadgeSize="small">
      <mat-icon>security</mat-icon>
    </button>

    <mat-menu #roleMenu="matMenu">
      <button mat-menu-item *ngFor="let role of availableRoles" (click)="switchRole(role)">
        <span>{{ role | titlecase }}</span>
        <mat-icon *ngIf="role === currentRole()">check</mat-icon>
      </button>
    </mat-menu>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleSwitcherComponent {
  private authService = inject(AuthService);

  roleChanged = output<UserRole>();

  availableRoles: UserRole[] = ['user', 'manager', 'admin'];

  currentRole(): UserRole | undefined {
    return this.authService.currentUser()?.role as UserRole | undefined;
  }

  switchRole(role: UserRole): void {
    this.authService.switchRole(role);
    this.roleChanged.emit(role);
  }
}
