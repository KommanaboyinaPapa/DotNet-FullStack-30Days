import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]',
  standalone: true
})
export class MovieHighlight {
  private originalBackground = '';

  constructor(private elementRef: ElementRef<HTMLElement>, private renderer: Renderer2) {}

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.originalBackground = getComputedStyle(this.elementRef.nativeElement).backgroundColor;
    this.renderer.setStyle(this.elementRef.nativeElement, 'backgroundColor', '#fff9ed');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.setStyle(this.elementRef.nativeElement, 'backgroundColor', this.originalBackground);
  }
}
