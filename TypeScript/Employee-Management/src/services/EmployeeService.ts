import { LogClass, LogMethod } from "../decorators/decorators.js";
import type { Department } from "../models/Department.js";
import type { Employee } from "../models/Employee.js";
import type { Manager } from "../models/Manager.js";
import type { IEmployeeService } from "../types/EmployeeTypes.js";

@LogClass
export class EmployeeService implements IEmployeeService {
    private departments: Department[] = [];
    private employees: Employee[] = [];
    private managers: Manager[] = [];

    @LogMethod
    addDepartment(department: Department): void {
        const alreadyAdded = this.departments.some(
            existingDepartment =>
                existingDepartment.departmentId === department.departmentId
        );

        if (alreadyAdded) {
            throw new Error(
                `Department ${department.departmentId} already exists.`
            );
        }

        this.departments.push(department);
    }

    @LogMethod
    addEmployee(employee: Employee): void {
        const department = this.departments.find(
            existingDepartment =>
                existingDepartment.departmentId === employee.departmentId
        );

        if (!department) {
            throw new Error(
                `Department ${employee.departmentId} does not exist.`
            );
        }

        const alreadyAdded = this.employees.some(
            existingEmployee =>
                existingEmployee.employeeId === employee.employeeId
        );

        if (alreadyAdded) {
            throw new Error(
                `Employee ${employee.employeeId} already exists.`
            );
        }

        this.employees.push(employee);
        department.addEmployee(employee);
    }

    @LogMethod
    getEmployeeById(employeeId: number): Employee | undefined {
        return this.employees.find(
            employee => employee.employeeId === employeeId
        );
    }

    getAllEmployees(): Employee[] {
        return [...this.employees];
    }

    getDepartmentEmployees(departmentId: number): Employee[] {
        const department = this.departments.find(
            existingDepartment =>
                existingDepartment.departmentId === departmentId
        );

        if (!department) {
            throw new Error(`Department ${departmentId} does not exist.`);
        }

        return department.getEmployees();
    }

    @LogMethod
    assignManager(manager: Manager, departmentId: number): void {
        const department = this.departments.find(
            existingDepartment =>
                existingDepartment.departmentId === departmentId
        );

        if (!department) {
            throw new Error(`Department ${departmentId} does not exist.`);
        }

        const managerExists = this.employees.some(
            employee => employee.employeeId === manager.employeeId
        );

        if (!managerExists) {
            throw new Error(
                `Manager ${manager.employeeId} must be added before assignment.`
            );
        }

        manager.departmentId = departmentId;
        manager.teamSize = department.getEmployeeCount();
        this.managers.push(manager);
    }
}
