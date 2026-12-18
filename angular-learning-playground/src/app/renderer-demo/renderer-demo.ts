import { Component, ElementRef, Renderer2, ViewChild } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-renderer-demo',
  templateUrl: './renderer-demo.html',
  styleUrl: './renderer-demo.css',
})
export class RendererDemo {
  @ViewChild('rendererHost', { static: true }) host!: ElementRef<HTMLElement>;
  private element: HTMLElement | null = null;
  private textNode: Node | null = null;
  private removeClickListener: (() => void) | null = null;
  message = '';

  constructor(private renderer: Renderer2) {}

  createElement(): void {
    if (this.element) return;
    // createElement creates an element without writing HTML directly.
    this.element = this.renderer.createElement('div');
  }

  createText(): void {
    if (!this.element) {
      this.message = 'Create the element first.';
      return;
    }
    if (this.textNode) return;
    this.textNode = this.renderer.createText('Hello from Renderer2');
  }

  appendChild(): void {
    if (!this.element) {
      this.message = 'Create the element first.';
      return;
    }
    if (this.textNode) this.renderer.appendChild(this.element, this.textNode);
    this.renderer.appendChild(this.host.nativeElement, this.element);
  }

  removeChild(): void {
    if (this.element && this.element.parentNode === this.host.nativeElement) {
      this.renderer.removeChild(this.host.nativeElement, this.element);
    }
  }

  addClass(): void {
    if (this.element) this.renderer.addClass(this.element, 'renderer-highlight');
  }

  removeClass(): void {
    if (this.element) this.renderer.removeClass(this.element, 'renderer-highlight');
  }

  setStyle(): void {
    if (this.element) this.renderer.setStyle(this.element, 'padding', '12px');
  }

  removeStyle(): void {
    if (this.element) this.renderer.removeStyle(this.element, 'padding');
  }

  setAttribute(): void {
    if (this.element) this.renderer.setAttribute(this.element, 'data-demo', 'renderer');
  }

  removeAttribute(): void {
    if (this.element) this.renderer.removeAttribute(this.element, 'data-demo');
  }

  setProperty(): void {
    if (this.element) this.renderer.setProperty(this.element, 'title', 'Created with Renderer2');
  }

  listen(): void {
    if (!this.element || this.removeClickListener) return;
    this.removeClickListener = this.renderer.listen(this.element, 'click', () => {
      this.message = 'The rendered element was clicked!';
    });
  }
}
