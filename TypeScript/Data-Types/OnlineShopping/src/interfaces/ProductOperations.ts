
import { Product } from "../models/Product.js";

export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(productId: number, updatedProduct: Product): void;
    deleteProduct(productId: number): void;
}

