import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { catchError, finalize, of } from 'rxjs';
import { ShowService } from '../../services/show';
import { Show } from '../../models/show.model';
import { ShowCardComponent } from '../../components/show-card/show-card';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, ShowCardComponent],
  template: `
    <section class="container py-4">
      <div class="d-flex flex-column flex-md-row justify-content-between align-md-items-center gap-3 mb-4">
        <div><h1>TV Shows</h1><p class="text-secondary mb-0">Browse and find series from TVMaze.</p></div>
      </div>

      <form class="row g-2 mb-4" (ngSubmit)="search()">
        <div class="col-md-5">
          <input class="form-control" [(ngModel)]="query" name="query" placeholder="Search TV shows..." aria-label="Search TV shows">
        </div>
        <div class="col-md-2 d-grid"><button class="btn btn-primary" type="submit">Search</button></div>
        <div class="col-md-2 d-grid"><button class="btn btn-outline-secondary" type="button" (click)="clearSearch()">Clear</button></div>
      </form>

      <div class="row g-2 mb-4">
        <div class="col-6 col-md-3">
          <select class="form-select" [(ngModel)]="languageFilter" aria-label="Language filter">
            <option value="">All languages</option>
            @for (language of languages; track language) { <option [value]="language">{{ language }}</option> }
          </select>
        </div>
        <div class="col-6 col-md-3">
          <select class="form-select" [(ngModel)]="genreFilter" aria-label="Genre filter">
            <option value="">All genres</option>
            @for (genre of genres; track genre) { <option [value]="genre">{{ genre }}</option> }
          </select>
        </div>
        <div class="col-6 col-md-3">
          <select class="form-select" [(ngModel)]="ratingFilter" aria-label="Rating filter">
            <option value="">All ratings</option><option value="9">9+</option><option value="8">8+</option>
            <option value="6">6+</option>
          </select>
        </div>
        <div class="col-6 col-md-3">
          <select class="form-select" [(ngModel)]="statusFilter" aria-label="Status filter">
            <option value="">All statuses</option>
            @for (status of statuses; track status) { <option [value]="status">{{ status }}</option> }
          </select>
        </div>
      </div>

      @if (loading) {
        <div class="text-center py-5"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div></div>
      } @else if (error) {
        <div class="alert alert-danger">{{ error }}</div>
      } @else {
        @if (filteredShows.length) {
          <div class="row g-4">
            @for (show of filteredShows; track show.id) {
              <div class="col-sm-6 col-lg-4 col-xl-3"><app-show-card [show]="show"></app-show-card></div>
            }
          </div>
        } @else {
          <div class="alert alert-info text-center">No Shows Found</div>
        }
      }
    </section>
  `
})
export class ShowsComponent implements OnInit {
  private showService = inject(ShowService);
  shows: Show[] = [];
  loading = false;
  error = '';
  query = '';
  languageFilter = '';
  genreFilter = '';
  ratingFilter = '';
  statusFilter = '';

  ngOnInit(): void { this.loadAll(); }

  get languages(): string[] { return [...new Set(this.shows.map(s => s.language).filter((x): x is string => !!x))].sort(); }
  get genres(): string[] { return [...new Set(this.shows.flatMap(s => s.genres || []))].sort(); }
  get statuses(): string[] { return [...new Set(this.shows.map(s => s.status).filter((x): x is string => !!x))].sort(); }
  get filteredShows(): Show[] {
    return this.shows.filter(show =>
      (!this.languageFilter || show.language === this.languageFilter) &&
      (!this.genreFilter || show.genres?.includes(this.genreFilter)) &&
      (!this.ratingFilter || (show.rating?.average ?? 0) >= Number(this.ratingFilter)) &&
      (!this.statusFilter || show.status === this.statusFilter));
  }

  loadAll(): void {
    this.loading = true; this.error = '';
    this.showService.getAllShows().pipe(
      catchError(() => { this.error = 'Unable to load TV shows. Please try again later.'; return of([]); }),
      finalize(() => this.loading = false)
    ).subscribe(shows => this.shows = shows);
  }

  search(): void {
    const term = this.query.trim();
    if (!term) { this.loadAll(); return; }
    this.loading = true; this.error = '';
    this.showService.searchShows(term).pipe(
      catchError(() => { this.error = 'Search could not be completed. Please try again.'; return of([]); }),
      finalize(() => this.loading = false)
    ).subscribe(results => this.shows = results.map(result => result.show));
  }

  clearSearch(): void { this.query = ''; this.languageFilter = ''; this.genreFilter = ''; this.ratingFilter = ''; this.statusFilter = ''; this.loadAll(); }
}
