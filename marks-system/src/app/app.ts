
import { Component } from '@angular/core';
import { StudentsComponent } from './pages/students/students';

@Component({
  selector: 'app-root',
  imports: [StudentsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
