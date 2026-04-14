import { Component, OnInit, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { OrdersService } from '../../core/services';
import { Order } from '../../core/models';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatDividerModule],
  template: `
    <div class="order-detail-container">
      <div class="header">
        <button mat-button routerLink="/orders">
          <mat-icon>arrow_back</mat-icon>
          Back to Orders
        </button>
        <h1>Order Details</h1>
      </div>

      <mat-card class="detail-card" *ngIf="order(); else loading">
        <mat-card-header>
          <mat-card-title>Order #{{ order()?.id }}</mat-card-title>
          <mat-card-subtitle>{{ order()?.date | date: 'full' }}</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <div class="detail-grid">
            <div class="detail-item">
              <label>Customer</label>
              <p>{{ order()?.customer || 'N/A' }}</p>
            </div>
            <div class="detail-item">
              <label>Item Name</label>
              <p>{{ order()?.itemName }}</p>
            </div>
            <div class="detail-item">
              <label>Quantity</label>
              <p>{{ order()?.quantity }}</p>
            </div>
            <div class="detail-item">
              <label>Price</label>
              <p>\${{ order()?.price | number: '1.2-2' }}</p>
            </div>
            <div class="detail-item">
              <label>Total</label>
              <p>\${{ (order() ? order()!.quantity * order()!.price : 0) | number: '1.2-2' }}</p>
            </div>
            <div class="detail-item">
              <label>Status</label>
              <p [class.status-completed]="order()?.status === 'completed'" [class.status-pending]="order()?.status === 'pending'" [class.status-cancelled]="order()?.status === 'cancelled'">
                {{ order()?.status | titlecase }}
              </p>
            </div>
          </div>

          <mat-divider></mat-divider>

          <div class="actions">
            <button mat-raised-button color="primary" (click)="onEdit()">
              <mat-icon>edit</mat-icon>
              Edit Order
            </button>
            <button mat-stroked-button color="warn" (click)="onDelete()">
              <mat-icon>delete</mat-icon>
              Delete Order
            </button>
          </div>
        </mat-card-content>
      </mat-card>

      <ng-template #loading>
        <mat-card class="detail-card">
          <mat-card-content>
            <p>Loading order details...</p>
          </mat-card-content>
        </mat-card>
      </ng-template>
    </div>
  `,
  styles: `
    .order-detail-container {
      max-width: 900px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 30px;

      button {
        margin-right: auto;
      }

      h1 {
        margin: 0;
        font-size: 28px;
        color: #333;
      }
    }

    .detail-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

      mat-card-header {
        border-bottom: 1px solid #e0e0e0;
        margin-bottom: 24px;
        padding-bottom: 16px;
      }

      mat-card-title {
        margin: 0;
        font-size: 24px;
        color: #333;
      }

      mat-card-subtitle {
        margin: 8px 0 0 0;
        color: #999;
      }
    }

    .detail-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 24px;
      margin-bottom: 24px;

      .detail-item {
        label {
          display: block;
          font-size: 12px;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
          font-weight: 600;
        }

        p {
          margin: 0;
          font-size: 18px;
          color: #333;
          font-weight: 500;

          &.status-completed {
            color: #2e7d32;
            background-color: #e8f5e9;
            padding: 8px 12px;
            border-radius: 6px;
            display: inline-block;
          }

          &.status-pending {
            color: #e65100;
            background-color: #fff3e0;
            padding: 8px 12px;
            border-radius: 6px;
            display: inline-block;
          }

          &.status-cancelled {
            color: #c62828;
            background-color: #ffebee;
            padding: 8px 12px;
            border-radius: 6px;
            display: inline-block;
          }
        }
      }
    }

    .actions {
      display: flex;
      gap: 16px;
      margin-top: 24px;

      button {
        flex: 1;

        mat-icon {
          margin-right: 8px;
        }
      }
    }

    @media (max-width: 768px) {
      .detail-grid {
        grid-template-columns: 1fr;
      }

      .actions {
        flex-direction: column;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderDetailComponent implements OnInit {
  order = signal<Order | undefined>(undefined);
  private orderId: string | null = null;

  constructor(private ordersService: OrdersService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.orderId = params['id'];
      if (this.orderId) {
        this.loadOrderDetail();
      }
    });
  }

  private loadOrderDetail(): void {
    if (!this.orderId) return;
    this.ordersService.getOrderById(this.orderId).subscribe({
      next: (order) => {
        this.order.set(order);
      },
      error: (err) => {
        console.error('Error loading order:', err);
      },
    });
  }

  onEdit(): void {
    console.log('Edit order:', this.order());
  }

  onDelete(): void {
    if (this.order() && confirm('Are you sure you want to delete this order?')) {
      this.ordersService.deleteOrder(this.order()!.id).subscribe({
        next: () => {
          console.log('Order deleted');
        },
        error: (err) => {
          console.error('Error deleting order:', err);
        },
      });
    }
  }
}
