"use strict";
// Implementing multiple interfaces
class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    displayDetails() {
        console.log("Employee ID:", this.id);
        console.log("Employee Name:", this.name);
        console.log("Employee Salary:", this.salary);
    }
    calculateSalary() {
        return this.salary;
    }
    writeCode() {
        console.log("Writing Code");
    }
    debugCode() {
        console.log("Debugging Code");
    }
    manualTesting() {
        console.log("Performing Manual Testing");
    }
    findBugs() {
        console.log("Finding Bugs");
    }
    reviewCode() {
        console.log("Reviewing Code");
    }
    designSystem() {
        console.log("Designing System");
    }
    writeTestScript() {
        console.log("Writing Test Scripts");
    }
    executeScript() {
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
