import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar.component';
import { NavbarComponent } from './navbar.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent],
  template: `
    <app-sidebar></app-sidebar>
    <div class="main-container">
      <app-navbar></app-navbar>
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: `
    .main-container {
      margin-left: 280px;
      transition: margin-left 0.3s ease;
      min-height: 100vh;
      background-color: #f8fafc;
    }

    .content {
      padding: 32px;
      min-height: calc(100vh - 80px);
      background-color: #f8fafc;
    }

    @media (max-width: 1024px) {
      .main-container {
        margin-left: 0;
      }

      .content {
        padding: 24px 16px;
      }
    }

    @media (max-width: 768px) {
      .content {
        padding: 16px 12px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {}
