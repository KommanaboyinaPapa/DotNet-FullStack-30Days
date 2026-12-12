
class Demo4 {
    title: string = "Multilevel Inheritance";

    display(): void {
        console.log("This is Demo4 class");
        console.log(this.title);
    }
}

class Test extends Demo4 {
    testmethod(): void {
        console.log("This is Test class");
    }
}

class Project extends Test {
    projectproperties(): void {
        console.log("This is Project class");
    }
}

let p = new Project();

p.display();
console.log(p.title);
p.testmethod();
p.projectproperties();
