"use strict";
class Demo {
    title = "Single Inheritance";
    display() {
        console.log("This is Parent class");
        console.log(this.title);
    }
}
class Test extends Demo {
    testmethod() {
        console.log("This is Child class");
    }
}
// Object creation
let t = new Test();
// Method and property calling
t.display();
console.log(t.title);
t.testmethod();
