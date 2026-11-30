import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const WISHLIST_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

async function getUserToken(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  return token?.apiToken as string | undefined;
}

// GET: جلب منتجات المفضلة
export async function GET(req: NextRequest) {
  try {
    const userToken = await getUserToken(req);

    if (!userToken) {
      return NextResponse.json(
        { message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    const response = await fetch(WISHLIST_URL, {
      method: "GET",
      headers: {
        token: userToken,
      },
      cache: "no-store",
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Get Wishlist Error:", error);

    return NextResponse.json(
      { message: "Failed to get wishlist" },
      { status: 500 }
    );
  }
}

// POST: إضافة منتج للمفضلة
export async function POST(req: NextRequest) {
  try {
    const userToken = await getUserToken(req);

    if (!userToken) {
      return NextResponse.json(
        { message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    const body = await req.json();

    if (!body.productId || typeof body.productId !== "string") {
      return NextResponse.json(
        { message: "Product ID is required" },
        { status: 400 }
      );
    }

    const response = await fetch(WISHLIST_URL, {
      method: "POST",
      headers: {
        token: userToken,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId: body.productId,
      }),
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Add Wishlist Error:", error);

    return NextResponse.json(
      { message: "Failed to add product to wishlist" },
      { status: 500 }
    );
  }
}