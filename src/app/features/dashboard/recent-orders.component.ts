import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { RouterLink } from '@angular/router';
import { Order, OrderPage } from '../../core/models';

@Component({
  selector: 'app-recent-orders',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    RouterLink,
  ],
  template: `
    <div class="recent-orders">
      <div class="header">
        <h2>Recent Orders</h2>
        <a mat-raised-button color="primary" routerLink="/orders">Go to Orders Page</a>
      </div>

      <div class="table-container">
        <table mat-table [dataSource]="orders()" class="orders-table">
          <!-- Item Name Column -->
          <ng-container matColumnDef="itemName">
            <th mat-header-cell *matHeaderCellDef>Item Name</th>
            <td mat-cell *matCellDef="let element">{{ element.itemName }}</td>
          </ng-container>

          <!-- Quantity Column -->
          <ng-container matColumnDef="quantity">
            <th mat-header-cell *matHeaderCellDef>Quantity</th>
            <td mat-cell *matCellDef="let element">{{ element.quantity }}</td>
          </ng-container>

          <!-- Date Column -->
          <ng-container matColumnDef="date">
            <th mat-header-cell *matHeaderCellDef>Date</th>
            <td mat-cell *matCellDef="let element">{{ element.date | date : 'short' }}</td>
          </ng-container>

          <!-- Price Column -->
          <ng-container matColumnDef="price">
            <th mat-header-cell *matHeaderCellDef>Price</th>
            <td mat-cell *matCellDef="let element">\${{ element.price | number : '1.2-2' }}</td>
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
              <button mat-icon-button (click)="onEdit.emit(element)" matTooltip="Edit">
                <mat-icon>edit</mat-icon>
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
        (page)="onPageChange.emit($event)"
      >
      </mat-paginator>
    </div>
  `,
  styles: `
    .recent-orders {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 1px solid #e0e0e0;

      h2 {
        margin: 0;
        font-size: 20px;
        color: #333;
      }

      a {
        text-decoration: none;
      }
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

      td {
        padding: 16px 24px;
      }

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

        a {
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
export class RecentOrdersComponent {
  orders = input.required<Order[]>();
  pageData = input.required<OrderPage>();

  onEdit = output<Order>();
  onPageChange = output<PageEvent>();

  displayedColumns = ['itemName', 'quantity', 'date', 'price', 'status', 'actions'];
}
