import { Required } from "../decorators/decorators.js";
import type { EmployeeDetails } from "../types/EmployeeTypes.js";

export class Employee implements EmployeeDetails {
    @Required
    employeeId!: number;

    @Required
    name!: string;

    @Required
    email!: string;

    departmentId: number;
    role: string;
    salary: number;

    constructor(
        employeeId: number,
        name: string,
        email: string,
        departmentId: number,
        role: string,
        salary: number
    ) {
        this.employeeId = employeeId;
        this.name = name;
        this.email = email;
        this.departmentId = departmentId;
        this.role = role;
        this.salary = salary;
    }

    getDetails(): EmployeeDetails {
        return {
            employeeId: this.employeeId,
            name: this.name,
            email: this.email,
            departmentId: this.departmentId,
            role: this.role,
            salary: this.salary
        };
    }

    getSummary(): string {
        return `${this.name} (${this.role}, ID: ${this.employeeId})`;
    }
}
