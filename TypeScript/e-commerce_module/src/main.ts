import { callUsers } from "./models/Users.js";
import {Product } from "./models/Product.js";     
let user = callUsers({name:"meghana",phoneNo:9986758938,age:21,email:"meghana@gmail.com",address:"Bangalore"});
console.log(user);


class Display extends Product{
    static callProductProperties(){
        let p1=new Product({name:"laptop",brand:"hp",price:50000});
        console.log(p1.getProducts());
        p1.productDetails.name="Mobile"
        p1.productDetails.brand="One Plus";
        console.log("Updated Product Name :",p1.getProducts());
        
    }
}
import { Order} from "./models/Order.js";

const order = new Order({
    orderId: "ORD101",
    customerId: 1,
    productName: "Laptop",
    quantity: 2,
    totalAmount: 100000
});

order.displayOrder();

import { Subject, college } from "./models/decorator/Students.js";

const subject = new Subject("TypeScript");

const student = new college(101);

console.log("Subject Name:", subject.name);
console.log("Student Roll Number:", student.rollNo);
 
import { AuthUser } from "./models/decorator/AuthUser.js";

const auth = new AuthUser("Meghana", "12345");

auth.login();
auth.logout();
import { AdminDashboard, UserDashboard } from "./models/decorator/RoleBaseAccess.js";

new AdminDashboard().display();
new UserDashboard().display();    