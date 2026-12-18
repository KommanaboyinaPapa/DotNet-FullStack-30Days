import { Component } from '@angular/core';
import { Student, StudentService } from '../student.service';

@Component({
  standalone: true,
  selector: 'app-services-demo',
  templateUrl: './services-demo.html',
  styleUrl: './services-demo.css',
})
export class ServicesDemo {
  students: Student[] = [];

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getStudents();
  }
}
