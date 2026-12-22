import { Component } from '@angular/core';
import { Studenttype } from '../../types/student-types';
import { Students } from '../../model/students-model';
import { NgClass } from '@angular/common';import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [NgClass, NgStyle],
  templateUrl: './students.html',
  styleUrl: './students.css',

})
export class StudentsComponent {


  showStudents = true;
   isActive = true;


  allStudent: Studenttype[] = Students;

  toggleStudents() {
    this.showStudents = !this.showStudents;
  }
}
