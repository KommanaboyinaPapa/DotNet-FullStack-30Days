
export class Product {

    private productId: number;
    private productName: string;
    private price: number = 0;

    constructor(
        productId: number,
        productName: string,
        price: number
    ) {
        this.productId = productId;
        this.productName = productName;
        this.setPrice(price);
    }

    public getProductId(): number {
        return this.productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public setProductName(productName: string): void {
        this.productName = productName;
    }

    public getPrice(): number {
        return this.price;
    }

    public setPrice(price: number): void {
        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Price must be a non-negative number.");
        }

        this.price = price;
    }

    public setProductId(productId: number): void {
        this.productId = productId;
    }

    public displayProduct(): void {
        console.log("Product ID:", this.productId);
        console.log("Product Name:", this.productName);
        console.log("Price:", this.price);
    }
}
