import {Component, inject} from '@angular/core';
import {Localstorage} from '../core/localstorage';

@Component({
  selector: 'app-demo5',
  imports: [],
  template: `
    <p>
      demo5 works!
    </p>
  `,
  styles: ``
})
export default class Demo5 {
  localStorageService = inject(Localstorage)
  constructor() {
    console.log(this.localStorageService.getItem('token'))
  }
}
