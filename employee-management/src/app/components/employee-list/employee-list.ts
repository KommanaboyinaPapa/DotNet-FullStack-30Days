import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee, EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-list',
  imports: [CommonModule, FormsModule],
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html'
})
export class EmployeeList {
  employees: Employee[] = [];
  showForm = false;
  editingId: number | null = null;
  formEmployee: Employee = this.emptyEmployee();

  constructor(private employeeService: EmployeeService) { this.refresh(); }
  private emptyEmployee(): Employee { return { id: 0, name: '', email: '', department: '', designation: '', status: 'Active' }; }
  refresh(): void { this.employees = this.employeeService.getEmployees(); }
  openAdd(): void { this.editingId = null; this.formEmployee = this.emptyEmployee(); this.showForm = true; }
  edit(employee: Employee): void { this.editingId = employee.id; this.formEmployee = { ...employee }; this.showForm = true; }
  save(): void {
    if (!this.formEmployee.name || !this.formEmployee.email || !this.formEmployee.department || !this.formEmployee.designation) return;
    if (this.editingId === null) {
      this.employeeService.addEmployee({ ...this.formEmployee, id: Math.max(100, ...this.employees.map(item => item.id)) + 1 });
    } else {
      this.employeeService.updateEmployee({ ...this.formEmployee, id: this.editingId });
    }
    this.showForm = false;
    this.refresh();
  }
  delete(employee: Employee): void {
    if (confirm(`Delete ${employee.name}?`)) { this.employeeService.deleteEmployee(employee.id); this.refresh(); }
  }
}
