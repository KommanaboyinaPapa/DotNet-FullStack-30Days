"use strict";
class Demo4 {
    title = "Multilevel Inheritance";
    display() {
        console.log("This is Demo4 class");
        console.log(this.title);
    }
}
class Test extends Demo4 {
    testmethod() {
        console.log("This is Test class");
    }
}
class Project extends Test {
    projectproperties() {
        console.log("This is Project class");
    }
}
let p = new Project();
p.display();
console.log(p.title);
p.testmethod();
p.projectproperties();
