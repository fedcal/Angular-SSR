import {afterNextRender, Directive, ElementRef, inject, Renderer2} from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class Highlight {

  el = inject(ElementRef<HTMLElement>)
  renderer2 = inject(Renderer2)

  constructor() {
    afterNextRender(() => {
      this.renderer2
        .setStyle(
          this.el.nativeElement,
          'backgroundColor',
          'orange'
        )
    })
  }

}
