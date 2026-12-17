
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MovieService } from '../../services/movie';
import { Movie } from '../../models/movie';
import { MovieCard } from '../movie-card/movie-card';

@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, FormsModule, MovieCard],
  templateUrl: './movies.html',
  styleUrl: './movies.css'
})
export class Movies {

  languages: string[] = [];
  selectedLanguage = 'All Languages';
  selectedStatus = 'All Movies';
  selectedMovie?: Movie;

  constructor(private movieService: MovieService) {
    this.languages = this.movieService.getLanguages();
  }

  get filteredMovies(): Movie[] {
    return this.movieService.filterMovies(this.selectedLanguage, this.selectedStatus);
  }

  selectMovie(movie: Movie): void {
    this.selectedMovie = movie;
  }

  resetFilters(): void {
    this.selectedLanguage = 'All Languages';
    this.selectedStatus = 'All Movies';
  }
}

