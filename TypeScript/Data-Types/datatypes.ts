let studentname: string = "Meghana";
console.log(studentname);
let age : number = 20;
console.log(age);

let isStudent: boolean = true;
let totalStudents: bigint = 125n;
let studentId: symbol = Symbol("student-id");
let emptyValue: null = null;
let notAssigned: undefined = undefined;

let courseName: "TypeScript" = "TypeScript";
let courseStatus: "active" | "completed" = "active";
let courseCode: 101 | 102 = 101;

let subjects: string[] = ["TypeScript", "C#", "SQL"];
let studentRecord: [string, number, boolean] = ["Meghana", 20, true];
let optionalRecord: [string, number?] = ["Meghana"];

enum CourseLevel {
    Beginner,
    Intermediate,
    Advanced,
}

let level: CourseLevel = CourseLevel.Intermediate;

let flexibleValue: any = "Any value";
flexibleValue = 42;

let unknownValue: unknown = "A value that needs checking";
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}

let studentDetails: object = {
    name: "Meghana",
    age: 20,
};

type StudentInfo = {
    name: string;
};

type StudentAgeInfo = {
    age: number;
};

type StudentIdentity = StudentInfo & StudentAgeInfo;

let identity: StudentIdentity = {
    name: "Meghana",
    age: 20,
};

function logCourseStatus(): void {
    console.log(courseStatus);
}

function failWithMessage(message: string): never {
    throw new Error(message);
}

console.log({
    isStudent,
    totalStudents,
    studentId,
    emptyValue,
    notAssigned,
    courseName,
    courseStatus,
    courseCode,
    subjects,
    studentRecord,
    optionalRecord,
    level,
    flexibleValue,
    studentDetails,
    identity,
});

logCourseStatus();
