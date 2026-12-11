function validate(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    console.log("Validate decorator executed");
    console.log("Class:", target.constructor.name);
    console.log("Method:", propertyKey);
}

class Login {

    @validate
    userLogin() {
        console.log("User Login Successfully");
    }
}

const login = new Login();
login.userLogin();