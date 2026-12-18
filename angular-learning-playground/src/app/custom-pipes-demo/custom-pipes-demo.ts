import { Component } from '@angular/core';
import { ReversePipe } from '../reverse.pipe';

@Component({
  standalone: true,
  imports: [ReversePipe],
  selector: 'app-custom-pipes-demo',
  templateUrl: './custom-pipes-demo.html',
  styleUrl: './custom-pipes-demo.css',
})
export class CustomPipesDemo {
  word = 'Angular';
}
