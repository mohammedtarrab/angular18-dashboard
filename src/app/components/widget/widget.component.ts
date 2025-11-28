import { Component, input } from '@angular/core';
import { Widget } from '../../models/dashboard';
import { NgComponentOutlet } from '@angular/common';

@Component({
  selector: 'app-widget',
  standalone: true,
  imports: [NgComponentOutlet],
  template: `
    <div class="container mat-elevation-z3">
      <h3 class="m-0">{{ data().label }}</h3>
      <ng-container [ngComponentOutlet]="data().content"/>
    </div>
  `,
  styles: `
  :host{
    display:block;
    border-radius:16px;
    margin-bottom:8px;
  }
  .container{
    position:relative;
    width:100;
    height:100;
    padding:32px;
    overflow:hidden;
    border-radius:inherit;
  }
  `,
})
export class WidgetComponent {
  data = input.required<Widget>();
}
