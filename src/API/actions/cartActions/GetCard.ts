"use server";

import { getTokenData } from "@/src/utilites/getTokenData";

export async function addToCart(prodId: string) {
  try {
    const token = await getTokenData();

    if (!token) {
      return { error: "Please login first" };
    }

    const response = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token,
        },
        body: JSON.stringify({
          productId: prodId,
        }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return {
        error: data.message || "Failed to add product to cart",
      };
    }

    return data;
  } catch (error) {
    console.error("Add To Cart Server Error:", error);

    return {
      error: "Something went wrong",
    };
  }
}