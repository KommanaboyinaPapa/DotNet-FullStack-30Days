"use strict";
class Person {
    name;
    age;
    email;
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
}
class Student extends Person {
    constructor(name, age, email) {
        super(name, age, email);
    }
    displayDetails() {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    study() {
        console.log(`${this.name} studied Well...`);
    }
    writeExam() {
        console.log(`${this.name} done there Exam...`);
    }
}
class Teacher extends Person {
    constructor(name, age, email) {
        super(name, age, email);
    }
    displayDetails() {
        console.log("----- Teacher Details -----");
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    teach() {
        console.log(`${this.name} is teaching...`);
    }
    takeAttendance() {
        console.log(`${this.name} is taking attendance...`);
    }
}
let std1 = new Student("sai", 25, "sai@gmail.com");
std1.displayDetails();
std1.study();
std1.writeExam();
let std2 = new Student("rani", 22, "rani@gmail.com");
std2.displayDetails();
std2.study();
std2.writeExam();
