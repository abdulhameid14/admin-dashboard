import { Component, OnInit, ChangeDetectionStrategy, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

type DateFilter = 'today' | 'yesterday' | 'this-week' | 'last-week' | 'this-month' | 'last-month' | 'custom';

@Component({
  selector: 'app-date-filter',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  template: `
    <div class="date-filter">
      <mat-form-field appearance="outline">
        <mat-label>Filter by Date</mat-label>
        <mat-select [ngModel]="selectedFilter()" (selectionChange)="onFilterChange_handler($event.value)">
          <mat-option value="today">Today</mat-option>
          <mat-option value="yesterday">Yesterday</mat-option>
          <mat-option value="this-week">This Week</mat-option>
          <mat-option value="last-week">Last Week</mat-option>
          <mat-option value="this-month">This Month</mat-option>
          <mat-option value="last-month">Last Month</mat-option>
          <mat-option value="custom">Custom</mat-option>
        </mat-select>
      </mat-form-field>

      <div class="date-range" *ngIf="selectedFilter() === 'custom'">
        <mat-form-field appearance="outline">
          <mat-label>From</mat-label>
          <input matInput [matDatepicker]="startPicker" [disabled]="true" [value]="startDate() | date:'yyyy-MM-dd'" />
          <mat-datepicker-toggle matSuffix [for]="startPicker"></mat-datepicker-toggle>
          <mat-datepicker #startPicker></mat-datepicker>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>To</mat-label>
          <input matInput [matDatepicker]="endPicker" [disabled]="true" [value]="endDate() | date:'yyyy-MM-dd'" />
          <mat-datepicker-toggle matSuffix [for]="endPicker"></mat-datepicker-toggle>
          <mat-datepicker #endPicker></mat-datepicker>
        </mat-form-field>

        <button mat-raised-button color="primary" (click)="applyCustomFilter()">Apply</button>
      </div>
    </div>
  `,
  styles: `
    .date-filter {
      display: flex;
      align-items: flex-end;
      gap: 16px;
      margin-bottom: 24px;
      flex-wrap: wrap;

      mat-form-field {
        min-width: 200px;
      }

      .date-range {
        display: flex;
        align-items: flex-end;
        gap: 12px;

        mat-form-field {
          min-width: 150px;
        }

        button {
          min-width: 100px;
        }
      }
    }

    @media (max-width: 768px) {
      .date-filter {
        flex-direction: column;
        align-items: stretch;

        mat-form-field {
          width: 100%;
        }

        .date-range {
          flex-direction: column;

          mat-form-field {
            width: 100%;
          }

          button {
            width: 100%;
          }
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DateFilterComponent implements OnInit {
  filterChange = output<DateFilter>();

  selectedFilter = signal<DateFilter>('this-month');
  startDate = signal<Date | null>(null);
  endDate = signal<Date | null>(null);

  ngOnInit(): void {
    this.setDefaultDateRange();
  }

  private setDefaultDateRange(): void {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    this.startDate.set(firstDay);
    this.endDate.set(today);
  }

  onFilterChange_handler(filter: DateFilter): void {
    this.selectedFilter.set(filter);
    this.filterChange.emit(filter);
  }

  applyCustomFilter(): void {
    this.onFilterChange_handler('custom');
  }
}
