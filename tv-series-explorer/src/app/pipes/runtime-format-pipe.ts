import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'runtimeFormat', standalone: true })
export class RuntimeFormatPipe implements PipeTransform {
  transform(runtime: number | null | undefined): string {
    if (runtime == null) return 'Unknown';
    if (runtime < 60) return `${runtime} mins`;
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;
    const hourText = `${hours} hr${hours === 1 ? '' : 's'}`;
    return minutes ? `${hourText} ${minutes} mins` : hourText;
  }
}
