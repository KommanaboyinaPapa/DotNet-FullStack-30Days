import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, finalize, of, switchMap } from 'rxjs';
import { ShowService } from '../../services/show';
import { Show } from '../../models/show.model';
import { RatingStatusPipe } from '../../pipes/rating-status-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';
import { GenreFormatPipe } from '../../pipes/genre-format-pipe';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { ShowStatusPipe } from '../../pipes/show-status-pipe';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, RatingStatusPipe, RuntimeFormatPipe, GenreFormatPipe, ShortDescriptionPipe, ShowStatusPipe],
  template: `
    <section class="container py-5">
      @if (loading) { <div class="text-center py-5"><div class="spinner-border text-primary"></div></div> }
      @else if (error) { <div class="alert alert-danger">{{ error }}</div> }
      @else if (show) {
        <a class="btn btn-outline-secondary mb-4" routerLink="/shows">Back to TV Shows</a>
        <div class="row g-4">
          <div class="col-md-4"><img [src]="show.image?.original || show.image?.medium || placeholder" class="img-fluid rounded shadow w-100" [alt]="show.name" (error)="onImageError($event)"></div>
          <div class="col-md-8">
            <h1>{{ show.name }}</h1>
            <p>{{ show.summary | shortDescription:500 }}</p>
            <dl class="row">
              <dt class="col-sm-3">Language</dt><dd class="col-sm-9">{{ show.language || 'Unknown' }}</dd>
              <dt class="col-sm-3">Genres</dt><dd class="col-sm-9">{{ show.genres | genreFormat }}</dd>
              <dt class="col-sm-3">Rating</dt><dd class="col-sm-9">{{ show.rating?.average | number:'1.1-1' }} ({{ show.rating?.average | ratingStatus }})</dd>
              <dt class="col-sm-3">Runtime</dt><dd class="col-sm-9">{{ show.runtime | runtimeFormat }}</dd>
              <dt class="col-sm-3">Premiered</dt><dd class="col-sm-9">{{ show.premiered | date:'mediumDate' }}</dd>
              <dt class="col-sm-3">Status</dt><dd class="col-sm-9">{{ show.status | showStatus }}</dd>
              <dt class="col-sm-3">Official website</dt><dd class="col-sm-9">
                @if (show.officialSite) { <a [href]="show.officialSite" target="_blank" rel="noopener">{{ show.officialSite }}</a> } @else { Not available }
              </dd>
            </dl>
            <a class="btn btn-primary" [routerLink]="['/shows', show.id, 'episodes']">View Episodes</a>
          </div>
        </div>
      }
    </section>
  `
})
export class ShowDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);
  show?: Show;
  loading = true;
  error = '';
  readonly placeholder = 'https://placehold.co/600x850/1f2937/ffffff?text=No+Image';

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        if (!Number.isFinite(id)) { this.error = 'Invalid show identifier.'; this.loading = false; return of(undefined); }
        return this.showService.getShowById(id).pipe(
          catchError(() => { this.error = 'Unable to load show details. Please try again later.'; return of(undefined); })
        );
      }),
      finalize(() => this.loading = false)
    ).subscribe(show => this.show = show);
  }
  onImageError(event: Event): void { (event.target as HTMLImageElement).src = this.placeholder; }
}
