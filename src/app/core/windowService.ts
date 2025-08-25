import {DOCUMENT, inject, Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WindowService {
  doc = inject(DOCUMENT);

  getWidth(): number | undefined {
    return this.doc.defaultView?.innerWidth
  }
}
