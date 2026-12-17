import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'movieDuration',
  standalone: true
})
export class MovieDurationPipe implements PipeTransform {
  transform(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours} ${hours === 1 ? 'hr' : 'hrs'} ${remainingMinutes} mins`;
  }
}
