import { Injectable } from '@angular/core';
import { JobApplication } from '../models/application';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private applications: JobApplication[] = [];
  private nextId = 1;

  addApplication(application: Omit<JobApplication, 'id'>): JobApplication {
    const stored = { ...application, id: `APP-${String(this.nextId++).padStart(4, '0')}` };
    this.applications = [...this.applications, stored];
    return stored;
  }

  getAllApplications(): JobApplication[] {
    return [...this.applications];
  }

  getApplicationById(id: string): JobApplication | undefined {
    return this.applications.find(application => application.id === id);
  }

  deleteApplication(id: string): void {
    this.applications = this.applications.filter(application => application.id !== id);
  }
}
