import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { EmployeeService, Task } from '../../services/employee';

@Component({
  selector: 'app-employee-dashboard',
  imports: [CommonModule],
  styleUrl: './employee-dashboard.css',
  templateUrl: './employee-dashboard.html'
})
export class EmployeeDashboard {
  tasks: Task[] = [];
  profile = {
    id: 101,
    name: 'Rahul Sharma',
    email: 'rahul@gmail.com',
    department: 'IT',
    designation: 'Developer'
  };

  constructor(public auth: AuthService, employeeService: EmployeeService) {
    this.tasks = employeeService.getTasks();
  }
}
