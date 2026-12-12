import { LogMethod } from "../decorators/decorators.js";
import type { ManagerDetails } from "../types/EmployeeTypes.js";
import { Employee } from "./Employee.js";

export class Manager extends Employee implements ManagerDetails {
    teamSize: number;

    constructor(
        employeeId: number,
        name: string,
        email: string,
        departmentId: number,
        salary: number,
        teamSize: number
    ) {
        super(employeeId, name, email, departmentId, "Manager", salary);
        this.teamSize = teamSize;
    }

    @LogMethod
    approveLeave(employee: Employee): string {
        return `${this.name} approved leave for ${employee.name}.`;
    }
}
