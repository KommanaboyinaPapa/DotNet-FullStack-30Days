import { Injectable } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  status: 'Active' | 'Inactive';
}

export interface Task {
  id: number;
  title: string;
  description: string;
  assignedDate: string;
  dueDate: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees: Employee[] = [
    { id: 101, name: 'Rahul Sharma', email: 'rahul@gmail.com', department: 'IT', designation: 'Developer', status: 'Active' },
    { id: 102, name: 'Priya Nair', email: 'priya@gmail.com', department: 'Human Resources', designation: 'HR Manager', status: 'Active' },
    { id: 103, name: 'Kiran Kumar', email: 'kiran@gmail.com', department: 'Finance', designation: 'Accountant', status: 'Inactive' },
    { id: 104, name: 'Sneha Rao', email: 'sneha@gmail.com', department: 'IT', designation: 'UI Designer', status: 'Active' },
    { id: 105, name: 'Arjun Reddy', email: 'arjun@gmail.com', department: 'Marketing', designation: 'Marketing Executive', status: 'Active' }
  ];

  private tasks: Task[] = [
    { id: 1, title: 'Complete Angular Project', description: 'Finish the employee management module and validation.', assignedDate: '2026-12-10', dueDate: '2026-12-20', status: 'In Progress' },
    { id: 2, title: 'Prepare Documentation', description: 'Prepare project documentation and diagrams.', assignedDate: '2026-12-12', dueDate: '2026-12-22', status: 'Pending' },
    { id: 3, title: 'Submit Weekly Report', description: 'Submit progress report to the department head.', assignedDate: '2026-12-08', dueDate: '2026-12-15', status: 'Completed' },
    { id: 4, title: 'Review UI Screens', description: 'Review dashboard screens for accessibility.', assignedDate: '2026-12-11', dueDate: '2026-12-18', status: 'In Progress' },
    { id: 5, title: 'Update Employee Records', description: 'Verify records and update missing information.', assignedDate: '2026-12-14', dueDate: '2026-12-24', status: 'Pending' }
  ];

  getEmployees(): Employee[] { return this.employees; }
  getTasks(): Task[] { return this.tasks; }
  addEmployee(employee: Employee): void { this.employees.push({ ...employee }); }
  updateEmployee(employee: Employee): void {
    const index = this.employees.findIndex(item => item.id === employee.id);
    if (index >= 0) this.employees[index] = { ...employee };
  }
  deleteEmployee(id: number): void { this.employees = this.employees.filter(item => item.id !== id); }
  getTotalEmployees(): number { return this.employees.length; }
}
