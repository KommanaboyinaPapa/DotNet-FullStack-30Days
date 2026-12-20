import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Show } from '../../models/show.model';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  selector: 'app-show-card',
  standalone: true,
  imports: [RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShowStatusPipe],
  template: `
    @if (show) {
      <article class="card h-100 show-card border-0 shadow-sm">
        <img [src]="show.image?.medium || placeholder" class="card-img-top show-card-image"
          [alt]="show.name" (error)="onImageError($event)">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">{{ show.name }}</h5>
          <p class="text-secondary mb-2">{{ show.language || 'Language unknown' }}</p>
          <div class="small mb-2">{{ show.genres | genreFormat }}</div>
          <div class="d-flex flex-wrap gap-1 mb-3">
            <span class="badge text-bg-warning">{{ show.rating?.average | ratingStatus }}</span>
            <span class="badge text-bg-secondary">{{ show.status | showStatus }}</span>
          </div>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <small>{{ show.runtime | runtimeFormat }}</small>
            <a class="btn btn-outline-primary btn-sm" [routerLink]="['/shows', show.id]">View Details</a>
          </div>
        </div>
      </article>
    }
  `,
  styles: [`
    .show-card-image { height: 320px; object-fit: cover; }
  `]
})
export class ShowCardComponent {
  @Input() show?: Show;
  readonly placeholder = 'https://placehold.co/210x295/1f2937/ffffff?text=No+Image';

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = this.placeholder;
  }
}
