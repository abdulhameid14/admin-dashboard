import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { AnalyticsMetric } from '../../core/models';

@Component({
  selector: 'app-analytics-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  template: `
    <mat-card class="metric-card" [@cardHover]="isHovered" (mouseenter)="isHovered = true" (mouseleave)="isHovered = false">
      <mat-card-content>
        <div class="card-header">
          <div class="icon-container">
            <mat-icon>{{ metric().icon }}</mat-icon>
          </div>
          <div class="change-badge" [class.positive]="metric().isPositive">
            <mat-icon>{{ metric().isPositive ? 'trending_up' : 'trending_down' }}</mat-icon>
            {{ metric().change }}%
          </div>
        </div>
        <div class="card-body">
          <p class="metric-title">{{ metric().title }}</p>
          <h3 class="metric-value">
            {{ metric().value | number : '1.0-0' }}
          </h3>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  animations: [
    trigger('cardHover', [
      state('false', style({
        transform: 'translateY(0)',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)'
      })),
      state('true', style({
        transform: 'translateY(-4px)',
        boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)'
      })),
      transition('false <=> true', [
        animate('0.2s cubic-bezier(0.4, 0, 0.2, 1)')
      ])
    ])
  ],
  styles: `
    .metric-card {
      background: #ffffff;
      border-radius: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06);
      border: 1px solid #e5e7eb;
      transition: all 0.2s ease;
      height: 100%;

      &:hover {
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07), 0 2px 4px rgba(0, 0, 0, 0.06);
        transform: translateY(-2px);
      }

      mat-card-content {
        padding: 24px;
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      .card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 20px;

        .icon-container {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 2px 4px rgba(102, 126, 234, 0.2);

          mat-icon {
            font-size: 24px;
            width: 24px;
            height: 24px;
          }
        }

        .change-badge {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 6px 12px;
          background-color: #fef3c7;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
          color: #d97706;

          &.positive {
            color: #059669;
            background-color: #d1fae5;
          }

          mat-icon {
            font-size: 14px;
            width: 14px;
            height: 14px;
          }
        }
      }

      .card-body {
        flex: 1;

        .metric-title {
          margin: 0;
          font-size: 14px;
          color: #6b7280;
          font-weight: 500;
          margin-bottom: 8px;
          text-transform: none;
          letter-spacing: 0;
        }

        .metric-value {
          margin: 0;
          font-size: 32px;
          font-weight: 700;
          color: #1f2937;
          line-height: 1.2;
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnalyticsCardComponent {
  metric = input.required<AnalyticsMetric>();
  isHovered = false;
}
