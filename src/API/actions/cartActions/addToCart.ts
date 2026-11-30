"use server";

import { getTokenData } from "@/src/utilites/getTokenData";

type AddToCartParams = {
  productId: string;
  count: number;
};

export async function addToCart({ productId, count }: AddToCartParams) {
  try {
    const token = await getTokenData();

    if (!token) {
      return { error: "Please login first" };
    }

    // 1. إضافة المنتج للسلة
    const addResponse = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token,
        },
        body: JSON.stringify({ productId }),
        cache: "no-store",
      }
    );

    const addData = await addResponse.json();

    if (!addResponse.ok) {
      return {
        error: addData.message || "Failed to add product",
      };
    }

    // 2. تحديث الكمية المطلوبة
    if (count > 1) {
      const updateResponse = await fetch(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            token,
          },
          body: JSON.stringify({ count }),
          cache: "no-store",
        }
      );

      const updateData = await updateResponse.json();

      if (!updateResponse.ok) {
        return {
          error: updateData.message || "Failed to update quantity",
        };
      }

      return updateData;
    }

    return addData;
  } catch (error) {
    console.error("Cart Error:", error);
    return { error: "Something went wrong" };
  }
}