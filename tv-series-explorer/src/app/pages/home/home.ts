import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero-section text-light">
      <div class="container py-5">
        <div class="col-lg-8 py-5">
          <h1 class="display-3 fw-bold">Discover your next favorite series</h1>
          <p class="lead mt-3">Explore shows, search by title, filter the catalog, and dive into episode details powered by TVMaze.</p>
          <a class="btn btn-primary btn-lg mt-3" routerLink="/shows">Explore TV Shows</a>
        </div>
      </div>
    </section>
  `
})
export class HomeComponent {}
