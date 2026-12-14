function Role(role: string) {
    return function(target: Function) { 
        console.log("class:", target);
        console.log("Required role:", role);
    }
}
@Role("admin")
export class AdminDashboard {
    display(){
        console.log("welcome to admin dashboard");  
    }
}
@Role("user")
export class UserDashboard {
    display(){
        console.log("welcome to user dashboard");  
    }
}