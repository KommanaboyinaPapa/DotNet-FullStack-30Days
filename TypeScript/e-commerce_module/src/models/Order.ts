
import type {  Ordertype } from "../types/OrderType.js";

export class Order {

    private orderId: string;
    private customerId: number;
    private productName: string;
    private quantity: number;
    private totalAmount: number;

    constructor(order: Ordertype) {
        this.orderId = order.orderId;
        this.customerId = order.customerId;
        this.productName = order.productName;
        this.quantity = order.quantity;
        this.totalAmount = order.totalAmount;
    }

    public displayOrder(): void {
        console.log("Order ID:", this.orderId);
        console.log("Customer ID:", this.customerId);
        console.log("Product Name:", this.productName);
        console.log("Quantity:", this.quantity);
        console.log("Total Amount:", this.totalAmount);
    }
}
