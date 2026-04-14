import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="login-container">
      <div class="login-background"></div>

      <mat-card class="login-card">
        <div class="login-header">
          <div class="logo">
            <mat-icon>dashboard</mat-icon>
          </div>
          <h1>Admin Dashboard</h1>
          <p>Sign in to your account</p>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onLogin()" class="login-form">
          <!-- Email Field -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Email Address</mat-label>
            <input matInput type="email" formControlName="email" placeholder="admin@example.com" />
            <mat-icon matPrefix>email</mat-icon>
            <mat-error *ngIf="loginForm.get('email')?.hasError('required')">
              Email is required
            </mat-error>
            <mat-error *ngIf="loginForm.get('email')?.hasError('email')">
              Please enter a valid email
            </mat-error>
          </mat-form-field>

          <!-- Role Selection -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Login Role</mat-label>
            <mat-select formControlName="role">
              <mat-option value="user">
                <mat-icon class="role-icon">person</mat-icon>
                User (Basic Access)
              </mat-option>
              <mat-option value="manager">
                <mat-icon class="role-icon">supervised_user_circle</mat-icon>
                Manager (Reports)
              </mat-option>
              <mat-option value="admin">
                <mat-icon class="role-icon">admin_panel_settings</mat-icon>
                Admin (Full Access)
              </mat-option>
            </mat-select>
            <mat-icon matPrefix>security</mat-icon>
          </mat-form-field>

          <!-- Password Field (Optional) -->
          <mat-form-field appearance="outline" class="full-width">
            <mat-label>Password</mat-label>
            <input
              matInput
              [type]="showPassword() ? 'text' : 'password'"
              formControlName="password"
              placeholder="••••••••"
            />
            <button
              mat-icon-button
              matSuffix
              (click)="togglePasswordVisibility()"
              type="button"
            >
              <mat-icon>{{ showPassword() ? 'visibility' : 'visibility_off' }}</mat-icon>
            </button>
          </mat-form-field>

          <!-- Error Message -->
          <div class="error-message" *ngIf="errorMessage()">
            <mat-icon>error</mat-icon>
            <span>{{ errorMessage() }}</span>
          </div>

          <!-- Login Button -->
          <button
            mat-raised-button
            color="primary"
            type="submit"
            class="login-button"
            [disabled]="isLoading()"
          >
            <mat-spinner diameter="20" *ngIf="isLoading()"></mat-spinner>
            <span *ngIf="!isLoading()">Sign In</span>
          </button>

          <!-- Demo Users Info -->
          <div class="demo-info">
            <p><strong>Demo Credentials:</strong></p>
            <p>✓ Admin: admin@example.com (Full access)</p>
            <p>✓ Manager: manager@example.com (Reports access)</p>
            <p>✓ User: user@example.com (Basic access)</p>
          </div>
        </form>
      </mat-card>
    </div>
  `,
  styles: [`
    .login-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .login-background {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><path d="M0,300 Q300,200 600,300 T1200,300 L1200,600 L0,600 Z" fill="rgba(255,255,255,0.1)"/></svg>');
      background-size: cover;
      animation: wave 15s linear infinite;
    }

    @keyframes wave {
      0% { transform: translateX(0); }
      100% { transform: translateX(100%); }
    }

    .login-card {
      position: relative;
      z-index: 10;
      width: 100%;
      max-width: 450px;
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      background: #ffffff;
      animation: slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .login-header {
      text-align: center;
      margin-bottom: 32px;

      .logo {
        width: 60px;
        height: 60px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 16px;
        color: white;
        font-size: 32px;
      }

      h1 {
        margin: 0 0 8px;
        font-size: 28px;
        font-weight: 700;
        color: #1f2937;
        letter-spacing: -0.5px;
      }

      p {
        margin: 0;
        font-size: 14px;
        color: #6b7280;
      }
    }

    .login-form {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .full-width {
        width: 100%;
      }
    }

    .error-message {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background-color: #fef2f2;
      border: 1px solid #fecaca;
      border-radius: 8px;
      color: #dc2626;
      font-size: 14px;
      animation: slideIn 0.3s ease;

      mat-icon {
        font-size: 18px;
        width: 18px;
        height: 18px;
      }
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-10px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .login-button {
      height: 48px;
      font-size: 16px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-top: 8px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
      position: relative;
      overflow: hidden;

      &:hover:not(:disabled) {
        box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
        transform: translateY(-2px);
      }

      &:disabled {
        opacity: 0.7;
      }

      mat-spinner {
        margin-right: 8px;
      }
    }

    .demo-info {
      margin-top: 24px;
      padding: 16px;
      background-color: #f0f9ff;
      border: 1px solid #bfdbfe;
      border-radius: 8px;
      font-size: 12px;
      color: #1e40af;

      p {
        margin: 6px 0;
        line-height: 1.6;

        &:first-child {
          font-weight: 600;
          margin-bottom: 12px;
        }
      }
    }

    @media (max-width: 600px) {
      .login-card {
        width: 90%;
        padding: 24px;
      }

      .login-header h1 {
        font-size: 24px;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm: FormGroup;
  isLoading = signal(false);
  errorMessage = signal('');
  showPassword = signal(false);

  constructor() {
    this.loginForm = this.fb.group({
      email: ['admin@example.com', [Validators.required, Validators.email]],
      role: ['admin', Validators.required],
      password: ['password123', Validators.required],
    });
  }

  togglePasswordVisibility(): void {
    this.showPassword.update(v => !v);
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.errorMessage.set('Please fill in all fields correctly');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    // Simulate API call delay
    setTimeout(() => {
      const { email, role, password } = this.loginForm.value;

      // Simulate authentication
      if (password.length >= 6) {
        this.authService.login(email, role as UserRole);
        this.router.navigate(['/dashboard']);
        this.isLoading.set(false);
      } else {
        this.errorMessage.set('Invalid credentials. Password must be at least 6 characters.');
        this.isLoading.set(false);
      }
    }, 1000);
  }
}
