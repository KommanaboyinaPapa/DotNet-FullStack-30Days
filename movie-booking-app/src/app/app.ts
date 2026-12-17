import { Component } from '@angular/core';
import { Movies } from './components/movies/movies';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Movies, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
