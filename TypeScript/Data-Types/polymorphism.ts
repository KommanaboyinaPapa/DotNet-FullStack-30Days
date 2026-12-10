class Amazon {

    order(): void {
        console.log("Amazon order placed");
    }
}

class Clothes extends Amazon {

    order(): void {
        console.log("Clothes ordered successfully");
    }
}

class GroceryItems extends Amazon {

    order(): void {
        console.log("Grocery items ordered successfully");
    }
}

class Footwear extends Amazon {

    order(): void {
        console.log("Footwear ordered successfully");
    }
}

// User
let user1: Amazon;

user1 = new Clothes();
user1.order();

user1 = new GroceryItems();
user1.order();

user1 = new Footwear();
user1.order();