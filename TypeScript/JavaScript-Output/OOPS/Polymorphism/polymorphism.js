"use strict";
class Amazon {
    order() {
        console.log("Amazon order placed");
    }
}
class Clothes extends Amazon {
    order() {
        console.log("Clothes ordered successfully");
    }
}
class GroceryItems extends Amazon {
    order() {
        console.log("Grocery items ordered successfully");
    }
}
class Footwear extends Amazon {
    order() {
        console.log("Footwear ordered successfully");
    }
}
// User
let user1;
user1 = new Clothes();
user1.order();
user1 = new GroceryItems();
user1.order();
user1 = new Footwear();
user1.order();
