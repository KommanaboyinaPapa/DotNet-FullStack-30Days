import { LogClass } from "../decorators/decorators.js";
import type { DepartmentDetails } from "../types/EmployeeTypes.js";
import type { Employee } from "./Employee.js";

@LogClass
export class Department implements DepartmentDetails {
    departmentId: number;
    departmentName: string;
    location: string;
    private employees: Employee[] = [];

    constructor(
        departmentId: number,
        departmentName: string,
        location: string
    ) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.location = location;
    }

    addEmployee(employee: Employee): void {
        const alreadyAdded = this.employees.some(
            existingEmployee =>
                existingEmployee.employeeId === employee.employeeId
        );

        if (alreadyAdded) {
            throw new Error(
                `Employee ${employee.employeeId} is already in ${this.departmentName}.`
            );
        }

        this.employees.push(employee);
    }

    getEmployees(): Employee[] {
        return [...this.employees];
    }

    getEmployeeCount(): number {
        return this.employees.length;
    }
}
