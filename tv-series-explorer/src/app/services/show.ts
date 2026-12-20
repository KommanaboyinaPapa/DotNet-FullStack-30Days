import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Show } from '../models/show.model';
import { ShowSearchResult } from '../models/show.model';
import { Episode } from '../models/episode.model';

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  private http = inject(HttpClient);

  private baseUrl = 'https://api.tvmaze.com';

  // Get all TV shows
  getAllShows(): Observable<Show[]> {
    return this.http.get<Show[]>(`${this.baseUrl}/shows?page=0`);
  }

  // Get show by ID
  getShowById(id: number): Observable<Show> {
    return this.http.get<Show>(`${this.baseUrl}/shows/${id}`);
  }

  // Search TV shows
  searchShows(name: string): Observable<ShowSearchResult[]> {
    return this.http.get<ShowSearchResult[]>(
      `${this.baseUrl}/search/shows?q=${encodeURIComponent(name)}`
    );
  }

  // Get episodes by show ID
  getEpisodesByShowId(id: number): Observable<Episode[]> {
    return this.http.get<Episode[]>(`${this.baseUrl}/shows/${id}/episodes`);
  }
}
