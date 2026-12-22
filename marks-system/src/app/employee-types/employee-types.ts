
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeType } from '../types/employee-types';
import { Employees } from '../model/employee-model';

@Component({
  selector: 'app-employee-types',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-types.html',
  styleUrl: './employee-types.css',
})
export class EmployeeTypes {

  allEmployees: EmployeeType[] = [...Employees];

  selectedEmployee: EmployeeType | null = null;

  editEmployee(employee: EmployeeType) {
    this.selectedEmployee = { ...employee };
  }

  saveEmployee() {
    if (this.selectedEmployee) {
      const index = this.allEmployees.findIndex(
        emp => emp.id === this.selectedEmployee!.id
      );

      if (index !== -1) {
        this.allEmployees[index] = { ...this.selectedEmployee };
      }

      this.selectedEmployee = null;
    }
  }

  cancelEdit() {
    this.selectedEmployee = null;
  }

  deleteEmployee(id: number) {
    const confirmDelete = confirm('Are you sure you want to delete this employee?');

    if (confirmDelete) {
      this.allEmployees = this.allEmployees.filter(
        employee => employee.id !== id
      );
    }
  }
}
