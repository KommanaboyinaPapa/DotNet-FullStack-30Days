import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  imports: [UpperCasePipe, LowerCasePipe, TitleCasePipe, DatePipe, CurrencyPipe],
  selector: 'app-pipes-demo',
  styleUrl: './pipes-demo.css',
  templateUrl: './pipes-demo.html',
})
export class PipesDemo {
  text = 'angular learning playground';
  today = new Date();
  price = 1299;
}
