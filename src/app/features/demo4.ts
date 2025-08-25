import {Component, inject, signal} from '@angular/core';
import {WindowService} from '../core/windowService';

@Component({
  selector: 'app-demo4',
  imports: [],
  template: `
    <h1>Demo 4: DOM e Injection</h1>

    <h2>{{w()}}</h2>
  `,
  styles: ``
})
export default class Demo4 {
  windowService = inject(WindowService)
  w = signal<number>(0)

  constructor() {
    console.log('demo4', this.windowService.getWidth())
  }
}
