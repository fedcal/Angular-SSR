import {afterNextRender, Component, signal} from '@angular/core';
import {Highlight} from '../shared/highlight';

@Component({
  selector: 'app-demo3',
  imports: [
    Highlight
  ],
  template: `
    <h1>Demo 3: afterNextRender</h1>

    <div>width: {{width()}}</div>

    <div appHighlight>
      Ciao
    </div>
  `,
  styles: ``
})
export default class Demo3 {
  width = signal<number>(0)

  constructor() {
    afterNextRender(() => {
      console.log(window.localStorage.getItem('token'))
      console.log(window.innerWidth)
      this.width.set(window.innerWidth)
    })
  }
}
