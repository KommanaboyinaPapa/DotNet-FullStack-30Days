import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Student } from '../../types/student';

@Component({
  selector: 'app-students-card',
  standalone: true,
  imports: [],
  templateUrl: './students-card.html',
  styleUrl: './students-card.css'
})
export class StudentsCard {

  @Input() student!: Student;

  @Output() viewDetails = new EventEmitter<number>();

  showDetails() {
    this.viewDetails.emit(this.student.id);
  }
}
