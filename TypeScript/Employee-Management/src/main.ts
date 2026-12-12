import { Department } from "./models/Department.js";
import { Employee } from "./models/Employee.js";
import { Manager } from "./models/Manager.js";
import { EmployeeService } from "./services/EmployeeService.js";

console.log("=== Employee Management Workflow ===");

const engineering = new Department(
    1,
    "Engineering",
    "Bangalore"
);
const marketing = new Department(
    2,
    "Marketing",
    "Hyderabad"
);

const developer = new Employee(
    101,
    "Meghana",
    "meghana@example.com",
    engineering.departmentId,
    "Developer",
    75000
);
const analyst = new Employee(
    102,
    "Arjun",
    "arjun@example.com",
    marketing.departmentId,
    "Analyst",
    62000
);
const manager = new Manager(
    201,
    "Priya",
    "priya@example.com",
    engineering.departmentId,
    95000,
    0
);

const service = new EmployeeService();

service.addDepartment(engineering);
service.addDepartment(marketing);
service.addEmployee(developer);
service.addEmployee(analyst);
service.addEmployee(manager);
service.assignManager(manager, engineering.departmentId);

console.log("\n=== Employee lookup ===");
const foundEmployee = service.getEmployeeById(developer.employeeId);
console.log(foundEmployee?.getSummary() ?? "Employee not found.");

console.log("\n=== Department employees ===");
const engineeringEmployees = service.getDepartmentEmployees(
    engineering.departmentId
);
engineeringEmployees.forEach(employee => {
    console.log(employee.getSummary());
});

console.log("\n=== Manager action ===");
console.log(manager.approveLeave(developer));

console.log("\n=== Required decorator validation ===");
try {
    new Employee(
        0,
        "Invalid ID",
        "invalid-id@example.com",
        engineering.departmentId,
        "Developer",
        50000
    );
} catch (error: unknown) {
    if (error instanceof Error) {
        console.log(`Rejected invalid ID: ${error.message}`);
    } else {
        throw error;
    }
}

try {
    new Employee(
        103,
        "Missing Email",
        "",
        engineering.departmentId,
        "Developer",
        50000
    );
} catch (error: unknown) {
    if (error instanceof Error) {
        console.log(`Rejected missing email: ${error.message}`);
    } else {
        throw error;
    }
}

console.log("\n=== Employee count ===");
console.log(`Total employees: ${service.getAllEmployees().length}`);
