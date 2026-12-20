import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, finalize, of, switchMap } from 'rxjs';
import { ShowService } from '../../services/show';
import { Episode } from '../../models/episode.model';
import { ShortDescriptionPipe } from '../../pipes/short-description-pipe';
import { RuntimeFormatPipe } from '../../pipes/runtime-format-pipe';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ShortDescriptionPipe, RuntimeFormatPipe],
  template: `
    <section class="container py-5">
      <div class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <h1>Episodes</h1>
        <a class="btn btn-outline-secondary" [routerLink]="['/shows', showId]">Back to Show Details</a>
      </div>
      @if (loading) { <div class="text-center py-5"><div class="spinner-border text-primary"></div></div> }
      @else if (error) { <div class="alert alert-danger">{{ error }}</div> }
      @else {
        <div class="mb-4 col-sm-4">
          <label class="form-label" for="seasonFilter">Season</label>
          <select id="seasonFilter" class="form-select" [(ngModel)]="seasonFilter">
            <option value="">All seasons</option>
            @for (season of seasons; track season) { <option [value]="season">Season {{ season }}</option> }
          </select>
        </div>
        @if (filteredEpisodes.length) {
          <div class="row g-4">
            @for (episode of filteredEpisodes; track episode.id) {
              <div class="col-md-6">
                <article class="card h-100 shadow-sm border-0">
                  <div class="row g-0 h-100">
                    <div class="col-sm-4">
                      <img [src]="episode.image?.medium || placeholder" class="episode-image w-100 h-100" [alt]="episode.name" (error)="onImageError($event)">
                    </div>
                    <div class="col-sm-8">
                      <div class="card-body">
                        <h5>{{ episode.name }}</h5>
                        <p class="small text-secondary mb-1">Season {{ episode.season }} · Episode {{ episode.number ?? 'Special' }}</p>
                        <p class="small mb-1">{{ episode.runtime | runtimeFormat }} · {{ episode.airdate ? (episode.airdate | date:'mediumDate') : 'Airdate unknown' }}</p>
                        <p class="small">{{ episode.summary | shortDescription:180 }}</p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            }
          </div>
        } @else { <div class="alert alert-info text-center">No Episodes Found</div> }
      }
    </section>
  `,
  styles: [`.episode-image { object-fit: cover; min-height: 220px; }`]
})
export class EpisodesComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private showService = inject(ShowService);
  episodes: Episode[] = [];
  loading = true;
  error = '';
  showId = 0;
  seasonFilter = '';
  readonly placeholder = 'https://placehold.co/300x220/1f2937/ffffff?text=No+Image';

  get seasons(): number[] { return [...new Set(this.episodes.map(e => e.season))].sort((a, b) => a - b); }
  get filteredEpisodes(): Episode[] {
    return this.seasonFilter ? this.episodes.filter(e => e.season === Number(this.seasonFilter)) : this.episodes;
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(
      switchMap(params => {
        this.showId = Number(params.get('id'));
        if (!Number.isFinite(this.showId)) { this.error = 'Invalid show identifier.'; this.loading = false; return of([]); }
        return this.showService.getEpisodesByShowId(this.showId).pipe(
          catchError(() => { this.error = 'Unable to load episodes. Please try again later.'; return of([]); })
        );
      }),
      finalize(() => this.loading = false)
    ).subscribe(episodes => this.episodes = episodes);
  }
  onImageError(event: Event): void { (event.target as HTMLImageElement).src = this.placeholder; }
}
