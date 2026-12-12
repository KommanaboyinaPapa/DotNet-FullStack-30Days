import type { Department } from "../models/Department.js";
import type { Employee } from "../models/Employee.js";
import type { Manager } from "../models/Manager.js";

export interface EmployeeDetails {
    employeeId: number;
    name: string;
    email: string;
    departmentId: number;
    role: string;
    salary: number;
}

export interface DepartmentDetails {
    departmentId: number;
    departmentName: string;
    location: string;
}

export interface ManagerDetails extends EmployeeDetails {
    teamSize: number;
}

export interface IEmployeeService {
    addDepartment(department: Department): void;
    addEmployee(employee: Employee): void;
    getEmployeeById(employeeId: number): Employee | undefined;
    getAllEmployees(): Employee[];
    getDepartmentEmployees(departmentId: number): Employee[];
    assignManager(manager: Manager, departmentId: number): void;
}
