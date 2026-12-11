import type{ ProductType } from "../types/ProductType.js"; 
export class Product{
    productDetails: ProductType;
    protected constructor(productDetails: ProductType){
        this.productDetails = productDetails;

    }
    getProducts(): ProductType{
        return this.productDetails;
    }
}