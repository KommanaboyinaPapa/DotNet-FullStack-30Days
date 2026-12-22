import { Component } from '@angular/core';
import { CourseType } from '../types/course-types';
import { Courses } from '../model/course-model';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css',
})
export class CourseDetails {
  allCourses: CourseType[] = Courses;
}
