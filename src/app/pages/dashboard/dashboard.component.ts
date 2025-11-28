import { Component, inject } from '@angular/core';
import { Widget } from '../../models/dashboard';
import { SubscribersComponent } from '../widgets/subscribers.component';
import { WidgetComponent } from '../../components/widget/widget.component';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  providers: [DashboardService],
  template: `
    <h2>Chanale Dashboard</h2>
    <!-- <div class="dashboard-widgets">
      @for (w of store.widgetes(); track w.id) {
      <app-widget [data]="w"></app-widget>
      }
    </div> -->
  `,
  styles: `
    .dashboard-widgets {
      display:grid;
      grid-template-columns:repeat(auto-fit,minmax(200px ,1fr));
      gap:16px;
  }
  `,
})
export class DashboardComponent {
  store = inject(DashboardService);
}
