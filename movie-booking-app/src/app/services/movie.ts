
import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  movies: Movie[] = [
    {
      id: 1,
      name: 'RRR',
      poster: 'https://upload.wikimedia.org/wikipedia/en/d/d7/RRR_Poster.jpg',
      language: 'Telugu',
      genre: 'Action Drama',
      description: 'Two legendary revolutionaries fight against British rule in this action-packed drama.',
      releaseDate: '2022-03-25',
      duration: 187,
      ticketPrice: 300,
      discount: 0.20,
      rating: 8.8,
      availableSeats: 50,
      totalSeats: 50,
      status: 'Now Showing'
    },
    {
      id: 2,
      name: 'Pushpa 2',
      poster: 'https://upload.wikimedia.org/wikipedia/en/1/11/Pushpa_2-_The_Rule.jpg',
      language: 'Telugu',
      genre: 'Action Thriller',
      description: 'Pushpa Raj continues his journey through the world of red sandalwood smuggling.',
      releaseDate: '2024-12-05',
      duration: 200,
      ticketPrice: 250,
      discount: 0.10,
      rating: 7.5,
      availableSeats: 0,
      totalSeats: 60,
      status: 'Housefull'
    },
    {
      id: 3,
      name: 'Kalki 2898 AD',
      poster: 'https://upload.wikimedia.org/wikipedia/en/4/4c/Kalki_2898_AD.jpg',
      language: 'Telugu',
      genre: 'Sci-Fi Action',
      description: 'A futuristic story inspired by Indian mythology and a mysterious prophecy.',
      releaseDate: '2024-06-27',
      duration: 181,
      ticketPrice: 350,
      discount: 0.15,
      rating: 8.0,
      availableSeats: 35,
      totalSeats: 50,
      status: 'Now Showing'
    },
    {
      id: 4,
      name: 'Salaar',
      poster: 'https://upload.wikimedia.org/wikipedia/en/a/a6/Salaar_Part_1_%E2%80%93_Ceasefire.jpg',
      language: 'Telugu',
      genre: 'Action',
      description: 'A powerful friendship and a violent struggle for power in a fictional kingdom.',
      releaseDate: '2023-12-22',
      duration: 175,
      ticketPrice: 280,
      discount: 0.05,
      rating: 6.5,
      availableSeats: 20,
      totalSeats: 50,
      status: 'Now Showing'
    },
    {
      id: 5,
      name: 'Jawan',
      poster: 'https://upload.wikimedia.org/wikipedia/en/3/39/Jawan_film_poster.jpg',
      language: 'Hindi',
      genre: 'Action Thriller',
      description: 'A man takes on a mission to correct social injustices.',
      releaseDate: '2023-09-07',
      duration: 169,
      ticketPrice: 250,
      discount: 0.10,
      rating: 7.0,
      availableSeats: 40,
      totalSeats: 50,
      status: 'Now Showing'
    },
    {
      id: 6,
      name: 'Leo',
      poster: 'https://upload.wikimedia.org/wikipedia/en/7/75/Leo_%282023_Indian_film%29.jpg',
      language: 'Tamil',
      genre: 'Action Thriller',
      description: 'A cafe owner with a mysterious past faces dangerous enemies.',
      releaseDate: '2023-10-19',
      duration: 164,
      ticketPrice: 220,
      discount: 0.05,
      rating: 7.2,
      availableSeats: 0,
      totalSeats: 50,
      status: 'Housefull'
    },
    {
      id: 7,
      name: 'Devara',
      poster: 'https://upload.wikimedia.org/wikipedia/en/f/f0/Devara_Part_1.jpg',
      language: 'Telugu',
      genre: 'Action Drama',
      description: 'A coastal warrior protects his people from dangerous forces.',
      releaseDate: '2027-01-15',
      duration: 180,
      ticketPrice: 300,
      discount: 0.20,
      rating: 8.6,
      availableSeats: 60,
      totalSeats: 60,
      status: 'Coming Soon'
    },
    {
      id: 8,
      name: 'Vikram',
      poster: 'https://upload.wikimedia.org/wikipedia/en/9/93/Vikram_2022_poster.jpg',
      language: 'Tamil',
      genre: 'Action Thriller',
      description: 'A special investigation team uncovers a dangerous criminal network.',
      releaseDate: '2022-06-03',
      duration: 175,
      ticketPrice: 270,
      discount: 0.10,
      rating: 8.3,
      availableSeats: 25,
      totalSeats: 50,
      status: 'Now Showing'
    }
  ];

  getMovies(): Movie[] {
    return this.movies;
  }

  getMovieById(id: number): Movie | undefined {
    return this.movies.find(movie => movie.id === id);
  }

  getLanguages(): string[] {
    return [...new Set(this.movies.map(movie => movie.language))];
  }

  getShowTimings(): string[] {
    return ['10:00 AM', '1:30 PM', '6:00 PM', '9:30 PM'];
  }

  filterMovies(language: string, status: string): Movie[] {
    return this.movies.filter(movie =>
      (language === 'All Languages' || movie.language === language) &&
      (status === 'All Movies' || movie.status === status)
    );
  }

  bookTicket(id: number): boolean {
    const movie = this.getMovieById(id);
    if (!movie || movie.status !== 'Now Showing' || movie.availableSeats <= 0) {
      return false;
    }
    movie.availableSeats -= 1;
    if (movie.availableSeats === 0) {
      movie.status = 'Housefull';
    }
    return true;
  }
}
