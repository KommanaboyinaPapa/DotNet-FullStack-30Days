import { Component, inject } from '@angular/core';
import { StudentService } from '../student.service';

@Component({
  standalone: true,
  selector: 'app-inject-function-demo',
  templateUrl: './inject-function-demo.html',
  styleUrl: './inject-function-demo.css',
})
export class InjectFunctionDemo {
  // inject() retrieves the service directly in a field initializer or constructor.
  private studentService = inject(StudentService);
  students = this.studentService.getStudents();
}
