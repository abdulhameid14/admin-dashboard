import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <div class="page-container">
      <h1>Items Management</h1>
      <mat-card>
        <mat-card-content>
          <p>Items management page coming soon...</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: `
    .page-container {
      h1 {
        margin: 0 0 24px 0;
        font-size: 32px;
        color: #333;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemsComponent {}
