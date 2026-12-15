import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, Router,RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

import { StudentsCard } from '../../components/students-card/students-card';
import { students } from '../../data/students';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentsCard,RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students {

  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private queryParams = toSignal(
    this.route.queryParamMap,
    { initialValue: this.route.snapshot.queryParamMap }
  );

  studentList = computed(() => {

    const department = this.queryParams().get('department');

    if (!department) {
      return students;
    }

    return students.filter(
      student => student.department === department
    );

  });

  onViewDetails(id: number) {
    this.router.navigate(['/students', id]);
  }

}
