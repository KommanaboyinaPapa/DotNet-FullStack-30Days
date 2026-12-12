interface Employee {
    id: number;
    name: string;
    salary: number;

    displayDetails(): void;
    calculateSalary(): number;
}

// Interface inheritance
interface Developer extends Employee {
    writeCode(): void;
    debugCode(): void;
}

interface Test extends Employee {
    manualTesting(): void;
    findBugs(): void;
}

// Developer interface inheritance
interface SeniorDeveloper extends Developer {
    reviewCode(): void;
    designSystem(): void;
}

// Test interface inheritance
interface AutomationTester extends Test {
    writeTestScript(): void;
    executeScript(): void;
}

// Implementing multiple interfaces
class ProjectLead implements SeniorDeveloper, AutomationTester {

    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    displayDetails(): void {
        console.log("Employee ID:", this.id);
        console.log("Employee Name:", this.name);
        console.log("Employee Salary:", this.salary);
    }

    calculateSalary(): number {
        return this.salary;
    }

    writeCode(): void {
        console.log("Writing Code");
    }

    debugCode(): void {
        console.log("Debugging Code");
    }

    manualTesting(): void {
        console.log("Performing Manual Testing");
    }

    findBugs(): void {
        console.log("Finding Bugs");
    }

    reviewCode(): void {
        console.log("Reviewing Code");
    }

    designSystem(): void {
        console.log("Designing System");
    }

    writeTestScript(): void {
        console.log("Writing Test Scripts");
    }

    executeScript(): void {
        console.log("Executing Test Scripts");
    }
}

// Object creation
let p = new ProjectLead(101, "Meghana", 50000);

// Calling methods
p.displayDetails();

console.log("Total Salary:", p.calculateSalary());

p.writeCode();
p.debugCode();

p.manualTesting();
p.findBugs();

p.reviewCode();
p.designSystem();

p.writeTestScript();
p.executeScript();
