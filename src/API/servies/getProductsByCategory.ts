
import { ProductsResponse } from "@/src/API/types/ProductType";

export async function getProductsByCategory(
  categoryId: string
): Promise<ProductsResponse> {
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products?category=${categoryId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category products");
  }

  const data: ProductsResponse = await response.json();

  return data;
}

