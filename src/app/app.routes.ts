import { Routes } from '@angular/router';
import { LayoutComponent } from './shared/components';
import { DashboardComponent } from './features/dashboard';
import { OrdersListComponent, OrderDetailComponent } from './features/orders';
import { ItemsComponent } from './features/items/items.component';
import { TransactionsComponent } from './features/transactions/transactions.component';
import { ReportsComponent } from './features/reports/reports.component';
import { MessagesComponent } from './features/messages/messages.component';
import { SupportComponent } from './features/support/support.component';
import { SettingsComponent } from './features/settings/settings.component';
import { UsersComponent } from './features/users/users.component';
import { LoginComponent } from './features/auth/login.component';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { PublicGuard } from './core/guards/public.guard';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [PublicGuard],
  },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        component: DashboardComponent,
      },
      {
        path: 'orders',
        component: OrdersListComponent,
      },
      {
        path: 'orders/:id',
        component: OrderDetailComponent,
        data: { prerender: false },
      },
      {
        path: 'items',
        component: ItemsComponent,
      },
      {
        path: 'transactions',
        component: TransactionsComponent,
      },
      {
        path: 'reports',
        component: ReportsComponent,
        canActivate: [RoleGuard], // Manager and Admin only
      },
      {
        path: 'messages',
        component: MessagesComponent,
      },
      {
        path: 'support',
        component: SupportComponent,
      },
      {
        path: 'settings',
        component: SettingsComponent,
        canActivate: [RoleGuard], // Admin only
      },
      {
        path: 'users',
        component: UsersComponent, // Placeholder - would be a users management component
        canActivate: [RoleGuard], // Admin only
        data: { requiresPermission: 'manage_users' },
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
