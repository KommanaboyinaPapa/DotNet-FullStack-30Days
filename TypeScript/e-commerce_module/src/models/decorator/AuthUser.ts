function authenticate(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    console.log("Authentication Decorator Executed");
    console.log("Class Name:", target.constructor.name);
    console.log("Method Name:", propertyKey);
}

export class AuthUser {

    userName: string;
    password: string;

    constructor(userName: string, password: string) {
        this.userName = userName;
        this.password = password;
    }

    @authenticate
    login() {
        console.log("User:", this.userName);
        console.log("Login Successful!");
    }

    @authenticate
    logout() {
        console.log("User Logged Out!");
    }
}