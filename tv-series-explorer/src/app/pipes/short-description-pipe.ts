import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'shortDescription', standalone: true })
export class ShortDescriptionPipe implements PipeTransform {
  transform(value: string | null | undefined, maxLength = 160): string {
    if (!value) return 'No description available.';
    const text = value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!text) return 'No description available.';
    return text.length > maxLength ? `${text.slice(0, maxLength).trim()}...` : text;
  }
}
