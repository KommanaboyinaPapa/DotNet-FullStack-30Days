
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie';
import { MovieHighlight } from '../../directives/movie-highlight';
import { TrendingMovie } from '../../directives/trending-movie';
import { DiscountPipe } from '../../pipes/discount';
import { MovieDurationPipe } from '../../pipes/movie-duration';

@Component({
  selector: 'app-movie-card',
  standalone: true,
  imports: [CommonModule, MovieHighlight, TrendingMovie, DiscountPipe, MovieDurationPipe],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css'
})
export class MovieCard {

  @Input() movie!: Movie;
  @Output() selected = new EventEmitter<Movie>();
  bookingMessage = '';

  constructor(private movieService: MovieService) {}

  get timings(): string[] {
    return this.movieService.getShowTimings();
  }

  get seatAvailability(): number {
    return this.movie.totalSeats ? (this.movie.availableSeats / this.movie.totalSeats) * 100 : 0;
  }

  get ratingStyle(): { color: string } {
    if (this.movie.rating >= 8) return { color: '#198754' };
    if (this.movie.rating >= 5) return { color: '#fd7e14' };
    return { color: '#dc3545' };
  }

  get priceStyle(): { color: string } {
    return { color: this.movie.discount > 0 ? '#198754' : '#212529' };
  }

  onPosterError(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (!image.src.endsWith('/poster-fallback.svg')) {
      image.src = '/poster-fallback.svg';
    }
  }

  book(): void {
    if (this.movieService.bookTicket(this.movie.id)) {
      this.bookingMessage = `Ticket booked successfully for ${this.movie.name}!`;
    } else {
      this.bookingMessage = 'Booking is unavailable for this movie.';
    }
  }

  select(): void {
    this.selected.emit(this.movie);
  }
}
