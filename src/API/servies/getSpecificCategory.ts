import { SpecificCategoryResponse } from "@/src/API/types/CategoryType";

export async function getSpecificCategory(
  categoryId: string
): Promise<SpecificCategoryResponse | null> {
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/categories/${categoryId}`
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch category");
  }

  const data: SpecificCategoryResponse = await response.json();

  return data;
}