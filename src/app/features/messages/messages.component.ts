import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <div class="page-container">
      <h1>Messages</h1>
      <mat-card>
        <mat-card-content>
          <p>Messages page coming soon...</p>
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
export class MessagesComponent {}
