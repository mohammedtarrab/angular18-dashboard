import { Injectable, signal } from '@angular/core';
import { Widget } from '../models/dashboard';
import { SubscribersComponent } from '../pages/widgets/subscribers.component';
import { ViewsComponent } from '../pages/widgets/views.component';

@Injectable()
export class DashboardService {
  widgetes = signal<Widget[]>([
    {
      id: 1,
      label: 'Sbuscribers',
      content: SubscribersComponent,
    },
    {
      id: 2,
      label: 'Views',
      content: ViewsComponent,
    },
  ]);
  constructor() {}
}
