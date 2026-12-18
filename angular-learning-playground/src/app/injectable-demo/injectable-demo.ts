import { Component } from '@angular/core';
import { StudentService } from '../student.service';

@Component({
  standalone: true,
  selector: 'app-injectable-demo',
  templateUrl: './injectable-demo.html',
  styleUrl: './injectable-demo.css',
})
export class InjectableDemo {
  studentCount = 0;

  constructor(private studentService: StudentService) {
    this.studentCount = this.studentService.getStudents().length;
  }
}
