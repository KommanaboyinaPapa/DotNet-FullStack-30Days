let nextOrderNumber = 1;

export namespace ShoppingUtils {
    export function calculateDiscount(
        amount: number,
        discountPercent: number
    ): number {
        if (!Number.isFinite(amount) || amount < 0) {
            throw new Error("Amount must be a non-negative number.");
        }

        if (
            !Number.isFinite(discountPercent) ||
            discountPercent < 0 ||
            discountPercent > 100
        ) {
            throw new Error("Discount percent must be between 0 and 100.");
        }

        return amount * (discountPercent / 100);
    }

    export function calculateTotal(unitPrice: number, quantity: number): number {
        if (!Number.isFinite(unitPrice) || unitPrice < 0) {
            throw new Error("Unit price must be a non-negative number.");
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            throw new Error("Quantity must be a positive whole number.");
        }

        return unitPrice * quantity;
    }

    export function generateOrderId(): string {
        const orderId = `ORD-${String(nextOrderNumber).padStart(4, "0")}`;
        nextOrderNumber += 1;
        return orderId;
    }
}
