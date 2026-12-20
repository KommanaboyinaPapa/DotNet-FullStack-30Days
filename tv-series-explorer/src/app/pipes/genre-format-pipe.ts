import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'genreFormat', standalone: true })
export class GenreFormatPipe implements PipeTransform {
  transform(genres: string[] | null | undefined): string {
    return genres?.length ? genres.join(' | ') : 'Not specified';
  }
}
