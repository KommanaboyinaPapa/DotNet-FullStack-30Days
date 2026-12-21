import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../services/application';
import { JobApplication } from '../models/application';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  selector: 'app-applications',
  styleUrl: './applications.css',
  templateUrl: './applications.html',
})
export class Applications {
  searchControl = new FormControl('', { nonNullable: true });
  roleControl = new FormControl('', { nonNullable: true });
  roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Software Tester', 'Data Analyst', 'UI/UX Designer'];

  constructor(private applicationService: ApplicationService) {}

  get applications(): JobApplication[] {
    return this.applicationService.getAllApplications();
  }

  get filteredApplications(): JobApplication[] {
    const search = this.searchControl.value.trim().toLowerCase();
    const roleFilter = this.roleControl.value;
    return this.applications.filter(application =>
      (!search || application.personalInformation.fullName.toLowerCase().includes(search)) &&
      (!roleFilter || application.professionalInformation.jobRole === roleFilter)
    );
  }

  deleteApplication(id: string): void {
    this.applicationService.deleteApplication(id);
  }
}
