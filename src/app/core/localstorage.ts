import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Localstorage {
  getItem(key: string) {
    return window.localStorage.getItem(key)
  }
}
