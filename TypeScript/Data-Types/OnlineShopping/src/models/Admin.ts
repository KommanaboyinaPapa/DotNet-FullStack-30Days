
import { User } from "./User.js";
import { Product } from "./Product.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";

export class Admin extends User implements ProductOperations {
    private products: Product[] = [];

    constructor(
        userId: number,
        name: string,
        email: string
    ) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log(`Role: System Administrator (${this.getUserSummary()})`);
    }

    addProduct(product: Product): void {
        this.products.push(product);
        console.log(`Product "${product.getProductName()}" added.`);
    }

    updateProduct(
        productId: number,
        updatedProduct: Product
    ): void {
        const index = this.products.findIndex(
            product => product.getProductId() === productId
        );

        if (index === -1) {
            console.log(`Product with ID ${productId} was not found.`);
            return;
        }

        this.products[index] = updatedProduct;
        console.log(`Product with ID ${productId} updated.`);
    }

    deleteProduct(productId: number): void {
        const index = this.products.findIndex(
            product => product.getProductId() === productId
        );

        if (index === -1) {
            console.log(`Product with ID ${productId} was not found.`);
            return;
        }

        this.products.splice(index, 1);
        console.log(`Product with ID ${productId} deleted.`);
    }

    viewProducts(): void {
        console.log("Available Products:");

        if (this.products.length === 0) {
            console.log("No products are currently available.");
            return;
        }

        this.products.forEach(product => {
            product.displayProduct();
        });
    }

    getProducts(): Product[] {
        return [...this.products];
    }
}
