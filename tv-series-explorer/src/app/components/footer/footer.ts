import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-dark text-light py-4 mt-auto">
      <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
        <span>&copy; {{ year }} TV Series Explorer</span>
        <a class="text-light" href="https://www.tvmaze.com/" target="_blank" rel="noopener">Powered by TVMaze</a>
      </div>
    </footer>
  `
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
