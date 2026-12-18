import { Injectable } from '@angular/core';

export interface Student {
  name: string;
  course: string;
  age: number;
}

// @Injectable makes this class available to Angular's dependency injection system.
// providedIn: 'root' creates one application-wide (singleton) service instance.
@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly students: Student[] = [
    { name: 'Asha', course: 'Angular', age: 20 },
    { name: 'Ravi', course: 'JavaScript', age: 22 },
  ];

  getStudents(): Student[] {
    return this.students;
  }
}
