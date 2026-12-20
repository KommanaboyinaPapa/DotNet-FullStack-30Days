import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="container text-center py-5">
      <h1 class="display-1">404</h1><h2>Page Not Found</h2>
      <p class="text-secondary">The page you requested does not exist.</p>
      <a class="btn btn-primary" routerLink="/home">Return Home</a>
    </section>
  `
})
export class NotFoundComponent {}
