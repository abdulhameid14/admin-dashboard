import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { User, UserRole } from '../../core/models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
  ],
  template: `
    <div class="users-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>User Management</mat-card-title>
          <mat-card-subtitle>Manage user accounts and permissions</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="actions">
            <button mat-raised-button color="primary" (click)="openUserDialog()">
              <mat-icon>add</mat-icon>
              Add User
            </button>
          </div>

          <table mat-table [dataSource]="users()" class="users-table">
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Name</th>
              <td mat-cell *matCellDef="let user">{{ user.name }}</td>
            </ng-container>

            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef>Email</th>
              <td mat-cell *matCellDef="let user">{{ user.email }}</td>
            </ng-container>

            <ng-container matColumnDef="role">
              <th mat-header-cell *matHeaderCellDef>Role</th>
              <td mat-cell *matCellDef="let user">{{ user.role }}</td>
            </ng-container>

            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let user">
                <span [class]="'status-' + user.status">{{ user.status }}</span>
              </td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let user">
                <button mat-icon-button (click)="editUser(user)">
                  <mat-icon>edit</mat-icon>
                </button>
                <button mat-icon-button color="warn" (click)="deleteUser(user)">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .users-container {
      padding: 24px;
    }

    .actions {
      margin-bottom: 24px;
    }

    .users-table {
      width: 100%;
    }

    .status-active {
      color: #4caf50;
      font-weight: 500;
    }

    .status-inactive {
      color: #f44336;
      font-weight: 500;
    }

    .status-pending {
      color: #ff9800;
      font-weight: 500;
    }
  `],
})
export class UsersComponent {
  private fb = inject(FormBuilder);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);

  users = signal<User[]>([
    {
      id: '1',
      name: 'John Admin',
      email: 'admin@example.com',
      role: 'admin',
      status: 'active',
      permissions: ['manage_users', 'view_reports', 'manage_settings'],
    },
    {
      id: '2',
      name: 'Jane Manager',
      email: 'manager@example.com',
      role: 'manager',
      status: 'active',
      permissions: ['view_reports'],
    },
    {
      id: '3',
      name: 'Bob User',
      email: 'user@example.com',
      role: 'user',
      status: 'active',
      permissions: [],
    },
  ]);

  displayedColumns = ['name', 'email', 'role', 'status', 'actions'];

  openUserDialog(user?: User) {
    // This would open a dialog for adding/editing users
    // For now, just log the action
    console.log('Open user dialog', user);
  }

  editUser(user: User) {
    this.openUserDialog(user);
  }

  deleteUser(user: User) {
    // This would delete the user
    console.log('Delete user', user);
  }
}
