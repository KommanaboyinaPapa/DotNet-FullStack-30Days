
function course(target: Function) {
    console.log("Course decorator executed...");
    console.log("Class Name:", target);
}

@course
export class Subject {
    name: string;

    constructor(name: string) {
        this.name = name;
        console.log("Subject class constructor executed...");
    }
}

function university(target: Function) {
    console.log("University decorator executed...");
    console.log("Class Name:", target);
}

@university 
export class college {
    rollNo: number;

    constructor(rollNo: number) {
        this.rollNo = rollNo;
        console.log("College class constructor executed...");
    }
}
