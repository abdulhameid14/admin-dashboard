import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PageEvent } from '@angular/material/paginator';
import { trigger, state, style, transition, animate, query, stagger } from '@angular/animations';
import { AnalyticsService, OrdersService } from '../../core/services';
import { AnalyticsMetric, LineChartData, BarChartData, Order, OrderPage } from '../../core/models';
import { AnalyticsCardComponent } from './analytics-card.component';
import { DateFilterComponent } from './date-filter.component';
import { LineChartComponent } from './line-chart.component';
import { BarChartComponent } from './bar-chart.component';
import { RecentOrdersComponent } from './recent-orders.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    AnalyticsCardComponent,
    DateFilterComponent,
    LineChartComponent,
    BarChartComponent,
    RecentOrdersComponent,
  ],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('staggerFadeIn', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ],
  template: `
    <div class="dashboard">
      <div class="dashboard-header" @fadeIn>
        <h1>Dashboard</h1>
        <p>Welcome back!</p>
      </div>

      <!-- Date Filter -->
      <app-date-filter (filterChange)="onDateFilterChange($event)" @fadeIn></app-date-filter>

      <!-- Analytics Cards -->
      <div class="analytics-grid" @staggerFadeIn>
        <div *ngIf="metricsLoading(); else metricsContent" class="loading-container">
          <mat-spinner diameter="40"></mat-spinner>
        </div>
        <ng-template #metricsContent>
          <app-analytics-card *ngFor="let metric of metrics()" [metric]="metric"></app-analytics-card>
        </ng-template>
      </div>

      <!-- Charts Section -->
      <div class="charts-grid" @staggerFadeIn>
        <mat-card class="chart-card" @fadeIn>
          <mat-card-header>
            <mat-card-title>Revenue Trend</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div *ngIf="lineChartLoading(); else lineChartContent" class="loading-container">
              <mat-spinner diameter="40"></mat-spinner>
            </div>
            <ng-template #lineChartContent>
              <app-line-chart [data]="lineChartData()"></app-line-chart>
            </ng-template>
          </mat-card-content>
        </mat-card>

        <mat-card class="chart-card" @fadeIn>
          <mat-card-header>
            <mat-card-title>Daily Visits</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div *ngIf="barChartLoading(); else barChartContent" class="loading-container">
              <mat-spinner diameter="40"></mat-spinner>
            </div>
            <ng-template #barChartContent>
              <app-bar-chart [data]="barChartData()"></app-bar-chart>
            </ng-template>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Recent Orders -->
      <div class="orders-section" @fadeIn>
        <app-recent-orders
          [orders]="orders()"
          [pageData]="pageData()"
          (onPageChange)="onOrdersPageChange($event)"
          (onEdit)="onEditOrder($event)"
        ></app-recent-orders>
      </div>
    </div>
  `,
  styles: `
    .dashboard {
      width: 100%;
      max-width: 1400px;
      margin: 0 auto;
    }

    .dashboard-header {
      margin-bottom: 32px;

      h1 {
        margin: 0;
        font-size: 28px;
        font-weight: 600;
        color: #1a1a1a;
        letter-spacing: -0.5px;
      }

      p {
        margin: 8px 0 0 0;
        color: #6b7280;
        font-size: 16px;
        font-weight: 400;
      }
    }

    .analytics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
      margin-bottom: 40px;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(480px, 1fr));
      gap: 24px;
      margin-bottom: 40px;

      .chart-card {
        background: #ffffff;
        border-radius: 16px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
        border: 1px solid #e5e7eb;
        overflow: hidden;
        transition: box-shadow 0.2s ease;

        &:hover {
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06);
        }

        mat-card-header {
          padding: 24px 24px 0 24px;
          background: transparent;
          border-bottom: none;

          mat-card-title {
            margin: 0;
            font-size: 18px;
            font-weight: 600;
            color: #1f2937;
            letter-spacing: -0.25px;
          }
        }

        mat-card-content {
          padding: 24px;
        }
      }
    }

    .orders-section {
      margin-top: 40px;
    }

    .loading-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 200px;
    }

    @media (max-width: 1024px) {
      .charts-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 768px) {
      .analytics-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }

      .dashboard-header {
        margin-bottom: 24px;

        h1 {
          font-size: 24px;
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  metrics = signal<AnalyticsMetric[]>([]);
  lineChartData = signal<LineChartData[]>([]);
  barChartData = signal<BarChartData[]>([]);
  orders = signal<Order[]>([]);
  pageData = signal<OrderPage>({
    items: [],
    total: 0,
    pageSize: 5,
    currentPage: 1,
  });

  metricsLoading = signal(false);
  lineChartLoading = signal(false);
  barChartLoading = signal(false);

  constructor(private analyticsService: AnalyticsService, private ordersService: OrdersService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    this.loadMetrics();
    this.loadCharts();
    this.loadOrders();
  }

  private loadMetrics(): void {
    this.metricsLoading.set(true);
    this.analyticsService.getMetrics().subscribe({
      next: (data) => {
        this.metrics.set(data);
        this.metricsLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading metrics:', err);
        this.metricsLoading.set(false);
      },
    });
  }

  private loadCharts(): void {
    this.lineChartLoading.set(true);
    this.barChartLoading.set(true);

    this.analyticsService.getLineChartData().subscribe({
      next: (data) => {
        this.lineChartData.set(data);
        this.lineChartLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading line chart:', err);
        this.lineChartLoading.set(false);
      },
    });

    this.analyticsService.getBarChartData().subscribe({
      next: (data) => {
        this.barChartData.set(data);
        this.barChartLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading bar chart:', err);
        this.barChartLoading.set(false);
      },
    });
  }

  private loadOrders(page: number = 1): void {
    this.ordersService.getOrders(page, 5).subscribe({
      next: (data) => {
        this.pageData.set(data);
        this.orders.set(data.items);
      },
      error: (err) => {
        console.error('Error loading orders:', err);
      },
    });
  }

  onDateFilterChange(filter: string): void {
    console.log('Date filter changed:', filter);
    this.loadDashboardData();
  }

  onOrdersPageChange(event: PageEvent): void {
    this.loadOrders(event.pageIndex + 1);
  }

  onEditOrder(order: any): void {
    console.log('Edit order:', order);
  }
}
