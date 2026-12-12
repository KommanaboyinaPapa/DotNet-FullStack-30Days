import { Admin } from "./models/Admin.js";
import { Customer } from "./models/Customer.js";
import { Order } from "./models/Order.js";
import { Product } from "./models/Product.js";
import { Storage } from "./generics/Storage.js";
import { ShoppingUtils } from "./utils/ShoppingUtils.js";

const admin = new Admin(1, "Avery Admin", "avery@example.com");
const customer = new Customer(2, "Casey Customer", "casey@example.com");

console.log("=== Login and roles ===");
admin.login();
admin.displayRole();
customer.login();
customer.displayRole();

console.log("\n=== Product management ===");
const laptop = new Product(101, "Laptop", 899.99);
const headphones = new Product(102, "Headphones", 79.5);
const temporaryProduct = new Product(103, "Old Mouse", 19.99);

admin.addProduct(laptop);
admin.addProduct(headphones);
admin.addProduct(temporaryProduct);
admin.updateProduct(103, new Product(103, "Wireless Mouse", 24.99));
admin.deleteProduct(102);
admin.viewProducts();

console.log("\n=== Customer product view ===");
customer.viewProducts(admin.getProducts());

console.log("\n=== placeOrder overloads ===");
customer.placeOrder("Laptop");
customer.placeOrder("Wireless Mouse", 2);
customer.placeOrder("Laptop", 1, "SAVE10");

console.log("\n=== Product price validation ===");
try {
    laptop.setPrice(-1);
} catch (error: unknown) {
    if (error instanceof Error) {
        console.log(`Rejected invalid price: ${error.message}`);
    } else {
        throw error;
    }
}

console.log("\n=== Generic storage ===");
const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

admin.getProducts().forEach(product => productStorage.addItem(product));
customerStorage.addItem(customer);

console.log(`Stored products: ${productStorage.getAllItems().length}`);
console.log(`Stored customers: ${customerStorage.getAllItems().length}`);
console.log(`First stored product: ${productStorage.getItem(0).getProductName()}`);

console.log("\n=== Order total and discount ===");
const orderQuantity = 2;
const subtotal = ShoppingUtils.calculateTotal(
    laptop.getPrice(),
    orderQuantity
);
const discount = ShoppingUtils.calculateDiscount(subtotal, 10);
const orderTotal = subtotal - discount;
const order = new Order(
    ShoppingUtils.generateOrderId(),
    customer.userId,
    laptop.getProductName(),
    orderQuantity,
    orderTotal
);

orderStorage.addItem(order);
orderStorage.getItem(0).displayOrder();
console.log(`Discount: $${discount.toFixed(2)}`);
console.log(`Stored orders: ${orderStorage.getAllItems().length}`);
