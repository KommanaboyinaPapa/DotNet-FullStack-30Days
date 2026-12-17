import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { Employee, EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrl: './admin-dashboard.css',
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboard {
  employees: Employee[] = [];
  editingId: number | null = null;
  showForm = false;
  formEmployee: Employee = this.emptyEmployee();

  constructor(public auth: AuthService, private employeeService: EmployeeService) {
    this.refresh();
  }

  private emptyEmployee(): Employee {
    return { id: 0, name: '', email: '', department: '', designation: '', status: 'Active' };
  }

  refresh(): void { this.employees = this.employeeService.getEmployees(); }
  departments(): number { return new Set(this.employees.map(employee => employee.department)).size; }
  activeCount(): number { return this.employees.filter(employee => employee.status === 'Active').length; }

  openAdd(): void {
    this.editingId = null;
    this.formEmployee = this.emptyEmployee();
    this.showForm = true;
  }

  edit(employee: Employee): void {
    this.editingId = employee.id;
    this.formEmployee = { ...employee };
    this.showForm = true;
  }

  save(): void {
    if (!this.formEmployee.name || !this.formEmployee.email || !this.formEmployee.department || !this.formEmployee.designation) return;
    if (this.editingId === null) {
      const nextId = Math.max(100, ...this.employees.map(employee => employee.id)) + 1;
      this.employeeService.addEmployee({ ...this.formEmployee, id: nextId });
    } else {
      this.employeeService.updateEmployee({ ...this.formEmployee, id: this.editingId });
    }
    this.showForm = false;
    this.refresh();
  }

  delete(employee: Employee): void {
    if (confirm(`Delete ${employee.name}?`)) {
      this.employeeService.deleteEmployee(employee.id);
      this.refresh();
    }
  }
}
