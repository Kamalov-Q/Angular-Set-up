import { Component, signal } from '@angular/core';
import { Home } from './home/home';
import { Header } from './components/header/header';

@Component({
  selector: 'app-root',
  imports: [Home, Header],
  template: `
  <app-header/>
<main>
<app-home/>
</main>
  `,
  styles: [
    `
    main {
      padding: 16px
    }
    `
  ],
})
export class App {
  protected readonly title = signal('Hello world!');
}
