import { Component } from '@angular/core';
export type MenuItem = {
  icon: string;
  label: string;
  route?: string;
};
@Component({
  selector: 'app-custom-sidenav',
  standalone: true,
  imports: [],
  template: `
    <div class="sidenav-header">
      <img src="assets/images/anime.jpg" width="100" alt="RRRR" />
      <div class="header-text">
        <h2>Your Channel</h2>
        <p>Mohammed Tarrab</p>
      </div>
    </div>
  `,
  styleUrl: './custom-sidenav.component.scss',
})
export class CustomSidenavComponent {}
