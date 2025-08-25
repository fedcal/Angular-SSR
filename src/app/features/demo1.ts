import {Component, inject, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-demo1',
  imports: [],
  template: `
    <h1>Demo HttpClient</h1>

    @for (user of users(); track user.id) {
      <li>{{user.name}}</li>
    }

    <h1>USER 1: {{user()?.name}}</h1>
  `,
  styles: ``
})
export default class Demo1 {
  http = inject(HttpClient)
  users = signal<User[]>([])
  user = signal<User | null>(null)

  ngOnInit() {
    this.http.get<User[]>('https://jsonplaceholder.typicode.com/users')
      .subscribe(res => {
        this.users.set(res)
      })
    this.http.get<User>('https://jsonplaceholder.typicode.com/users/1')
      .subscribe(res => {
        this.user.set(res)
      })

  }
}

export type User = {
  id: number;
  name: string;
}
