import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { OrdersService } from '../../core/services';
import { Order, OrderPage } from '../../core/models';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="orders-container">
      <div class="header">
        <h1>Orders</h1>
        <button mat-raised-button color="primary">
          <mat-icon>add</mat-icon>
          New Order
        </button>
      </div>

      <mat-card class="orders-card">
        <mat-card-content>
          <div *ngIf="loading(); else ordersList" class="loading-container">
            <mat-spinner diameter="50"></mat-spinner>
          </div>

          <ng-template #ordersList>
            <div class="table-container">
              <table mat-table [dataSource]="orders()" class="orders-table">
                <!-- Item Name Column -->
                <ng-container matColumnDef="itemName">
                  <th mat-header-cell *matHeaderCellDef>Item Name</th>
                  <td mat-cell *matCellDef="let element">{{ element.itemName }}</td>
                </ng-container>

                <!-- Customer Column -->
                <ng-container matColumnDef="customer">
                  <th mat-header-cell *matHeaderCellDef>Customer</th>
                  <td mat-cell *matCellDef="let element">{{ element.customer || 'N/A' }}</td>
                </ng-container>

                <!-- Quantity Column -->
                <ng-container matColumnDef="quantity">
                  <th mat-header-cell *matHeaderCellDef>Quantity</th>
                  <td mat-cell *matCellDef="let element">{{ element.quantity }}</td>
                </ng-container>

                <!-- Date Column -->
                <ng-container matColumnDef="date">
                  <th mat-header-cell *matHeaderCellDef>Date</th>
                  <td mat-cell *matCellDef="let element">{{ element.date | date: 'short' }}</td>
                </ng-container>

                <!-- Price Column -->
                <ng-container matColumnDef="price">
                  <th mat-header-cell *matHeaderCellDef>Price</th>
                  <td mat-cell *matCellDef="let element">\${{ element.price | number: '1.2-2' }}</td>
                </ng-container>

                <!-- Status Column -->
                <ng-container matColumnDef="status">
                  <th mat-header-cell *matHeaderCellDef>Status</th>
                  <td mat-cell *matCellDef="let element">
                    <mat-chip
                      [class.completed]="element.status === 'completed'"
                      [class.pending]="element.status === 'pending'"
                      [class.cancelled]="element.status === 'cancelled'"
                    >
                      {{ element.status | titlecase }}
                    </mat-chip>
                  </td>
                </ng-container>

                <!-- Actions Column -->
                <ng-container matColumnDef="actions">
                  <th mat-header-cell *matHeaderCellDef>Actions</th>
                  <td mat-cell *matCellDef="let element">
                    <button mat-icon-button [routerLink]="['/orders', element.id]" matTooltip="View Details">
                      <mat-icon>visibility</mat-icon>
                    </button>
                    <button mat-icon-button (click)="onEdit(element)" matTooltip="Edit">
                      <mat-icon>edit</mat-icon>
                    </button>
                    <button mat-icon-button (click)="onDelete(element)" matTooltip="Delete" color="warn">
                      <mat-icon>delete</mat-icon>
                    </button>
                  </td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns" class="table-row"></tr>
              </table>
            </div>

            <mat-paginator
              #paginator
              [length]="pageData().total"
              [pageSize]="pageData().pageSize"
              [pageSizeOptions]="[5, 10, 25]"
              (page)="onPageChange($event)"
            >
            </mat-paginator>
          </ng-template>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `
    .orders-container {
      width: 100%;
      max-width: 1400px;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;

      h1 {
        margin: 0;
        font-size: 32px;
        color: #333;
        font-weight: 700;
      }

      button {
        display: flex;
        align-items: center;
        gap: 8px;
      }
    }

    .orders-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      overflow: hidden;
    }

    .loading-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
    }

    .table-container {
      overflow-x: auto;
    }

    .orders-table {
      width: 100%;

      th {
        background-color: #f5f5f5;
        font-weight: 600;
        color: #666;
        text-transform: uppercase;
        font-size: 12px;
      }

      td,
      th {
        padding: 16px 24px;
      }
    }

    .table-row {
      border-bottom: 1px solid #e0e0e0;

      &:hover {
        background-color: #f9f9f9;
      }
    }

    mat-chip {
      &.completed {
        background-color: #e8f5e9 !important;
        color: #2e7d32 !important;
      }

      &.pending {
        background-color: #fff3e0 !important;
        color: #e65100 !important;
      }

      &.cancelled {
        background-color: #ffebee !important;
        color: #c62828 !important;
      }
    }

    ::ng-deep {
      .mat-mdc-paginator {
        border-top: 1px solid #e0e0e0;
      }
    }

    @media (max-width: 768px) {
      .header {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;

        button {
          width: 100%;
        }
      }

      .table-container {
        font-size: 12px;
      }

      td,
      th {
        padding: 8px 12px;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrdersListComponent implements OnInit {
  orders = signal<Order[]>([]);
  pageData = signal<OrderPage>({
    items: [],
    total: 0,
    pageSize: 5,
    currentPage: 1,
  });
  loading = signal(false);

  displayedColumns = ['itemName', 'customer', 'quantity', 'date', 'price', 'status', 'actions'];

  constructor(private ordersService: OrdersService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  private loadOrders(page: number = 1): void {
    this.loading.set(true);
    this.ordersService.getOrders(page, 5).subscribe({
      next: (data) => {
        this.pageData.set(data);
        this.orders.set(data.items);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.loading.set(false);
      },
    });
  }

  onPageChange(event: PageEvent): void {
    this.loadOrders(event.pageIndex + 1);
  }

  onEdit(order: Order): void {
    console.log('Edit order:', order);
  }

  onDelete(order: Order): void {
    if (confirm(`Are you sure you want to delete order for ${order.itemName}?`)) {
      this.ordersService.deleteOrder(order.id).subscribe({
        next: () => {
          console.log('Order deleted');
          this.loadOrders();
        },
        error: (err) => {
          console.error('Error deleting order:', err);
        },
      });
    }
  }
}
