export interface ProductInfo {
    // 9. Verify that detail is visible: product name, category, price, availability, condition, brand
    name: string;
    category?: string;
    price?: number;
    availability?: string;
    condition?: string;
    brand?: string;
    quantity?: number,
    total?: number

}