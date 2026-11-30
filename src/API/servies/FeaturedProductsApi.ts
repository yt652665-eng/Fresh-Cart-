import type { ProducteType } from "../types/FeaturedProducts"
export default async function FeaturedProductsApi():Promise<ProducteType[]> {
    try {
        const res = await fetch('https://ecommerce.routemisr.com/api/v1/products');
        if (!res.ok) {
            throw new Error('Failed to fetch data');
        }
        const Payload = await res.json()
        return Payload.data
    }
    catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}

export async function ProductDetailsApi(prodId: string): Promise<ProducteType> {
    try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${prodId}`);
        if (!res.ok) {
            throw new Error('Failed to fetch data');
        }
        const Payload = await res.json()
        return Payload.data
    }
    catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}