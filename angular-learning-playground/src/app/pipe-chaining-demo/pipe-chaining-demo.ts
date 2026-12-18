import { Component } from '@angular/core';
import { TitleCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  standalone: true,
  imports: [TitleCasePipe, UpperCasePipe],
  selector: 'app-pipe-chaining-demo',
  templateUrl: './pipe-chaining-demo.html',
  styleUrl: './pipe-chaining-demo.css',
})
export class PipeChainingDemo {
  text = 'pipe chaining makes text transformations easy';
}
