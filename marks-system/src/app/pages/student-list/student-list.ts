
import { Component } from '@angular/core';


import { Studenttype } from '../../types/student-types';
import { Students } from '../../model/students-model';

@Component({
  selector: 'app-student-list',
  standalone: true,

  imports: [],

  styleUrl: './student-list.css',
  templateUrl: './student-list.html',
})

export class StudentList {

  allStudent: Studenttype[] = Students;

}
