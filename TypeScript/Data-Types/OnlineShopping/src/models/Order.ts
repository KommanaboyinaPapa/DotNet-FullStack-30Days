export class Order {
    constructor(
        public readonly orderId: string,
        public readonly customerId: number,
        public readonly productName: string,
        public readonly quantity: number,
        public readonly total: number
    ) {}

    displayOrder(): void {
        console.log(`Order ID: ${this.orderId}`);
        console.log(`Customer ID: ${this.customerId}`);
        console.log(`Product: ${this.productName}`);
        console.log(`Quantity: ${this.quantity}`);
        console.log(`Total: $${this.total.toFixed(2)}`);
    }
}
