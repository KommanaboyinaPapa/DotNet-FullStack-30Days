import { Component } from '@angular/core';
import { Student, StudentService } from '../student.service';

@Component({
  standalone: true,
  selector: 'app-dependency-injection-demo',
  templateUrl: './dependency-injection-demo.html',
  styleUrl: './dependency-injection-demo.css',
})
export class DependencyInjectionDemo {
  // Angular reads the constructor parameter type and injects StudentService.
  firstStudent: Student | undefined;

  constructor(private studentService: StudentService) {
    this.firstStudent = this.studentService.getStudents()[0];
  }
}
