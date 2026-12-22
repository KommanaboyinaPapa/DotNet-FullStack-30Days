import { Component } from '@angular/core';

import { StudentList } from './pages/student-list/student-list';
import { CourseDetails } from './course-details/course-details';
import { EmployeeTypes } from './employee-types/employee-types';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    StudentList,
    CourseDetails,
    EmployeeTypes
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}
