import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'main-component',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ecommerce');
}
