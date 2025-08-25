import {Component, inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';

@Component({
  selector: 'app-demo2',
  imports: [],
  template: `
    <h1>Demo 2: isPlatformBrowser</h1>
  `,
  styles: ``
})
export default class Demo2 {
  platformId = inject(PLATFORM_ID);

  constructor() {
    if(isPlatformBrowser(this.platformId)) {
      console.log('---- DEMO2 ---- ')

      console.log('printed client only')
      console.log(window.localStorage.getItem('token'))
      console.log(window.innerWidth)
    }

    console.log('printed on server and client')
  }
}
