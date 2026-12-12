import { User } from "./User.js";
import { Product } from "./Product.js";

export class Customer extends User {
    displayRole(): void {
        console.log(`Role: Customer (${this.getUserSummary()})`);
    }

    placeOrder(productName: string): void;
    placeOrder(productName: string, quantity: number): void;
    placeOrder(productName: string, quantity: number, couponCode: string): void;

    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {
        console.log(`Order details for ${this.name}:`);
        console.log(`Product: ${productName}`);
        console.log(`Quantity: ${quantity}`);

        if (couponCode) {
            console.log(`Coupon code: ${couponCode}`);
        }
    }

    viewProducts(products: Product[]): void {
        console.log("Available products for customer:");

        if (products.length === 0) {
            console.log("No products are currently available.");
            return;
        }

        products.forEach(product => product.displayProduct());
    }
}
