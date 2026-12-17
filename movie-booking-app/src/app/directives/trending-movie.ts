import { Directive, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovie {
  private rating = 0;

  @Input('appTrendingMovie')
  set movieRating(value: number) {
    this.rating = value ?? 0;
  }

  @HostBinding('style.border')
  get border(): string {
    return this.rating >= 8.5 ? '3px solid #ffc107' : '';
  }

  @HostBinding('style.boxShadow')
  get shadow(): string {
    return this.rating >= 8.5 ? '0 0 18px rgba(255, 193, 7, 0.45)' : '';
  }
}
