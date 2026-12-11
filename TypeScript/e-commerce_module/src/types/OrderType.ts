
export interface Ordertype {
    orderId: string;
    customerId: number;
    productName: string;
    quantity: number;
    totalAmount: number;
    couponCode?: string;
}
