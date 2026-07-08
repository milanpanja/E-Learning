import { Component } from '@angular/core';
import { DashboardComponent } from '../../components/dashboard/dashboard.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [DashboardComponent],
  template: `
    <div class="page-pad">
      <app-dashboard></app-dashboard>
    </div>
  `,
  styles: [`.page-pad{ padding-top:40px; }`]
})
export class DashboardPageComponent {}
