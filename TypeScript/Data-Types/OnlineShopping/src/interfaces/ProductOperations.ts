
import { Product } from "../models/Product";

export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(productId: number, updatedProduct: Product): void;
    deleteProduct(productId: number): void;
}

