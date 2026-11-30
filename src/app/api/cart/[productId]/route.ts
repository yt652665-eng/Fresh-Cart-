
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

type RouteContext = {
  params: Promise<{ productId: string }>;
};

async function getAuthToken(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  });

  return token?.apiToken;
}

// تعديل كمية المنتج
export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { productId } = await context.params;
    const body = await req.json();
    const count = Number(body.count);

    if (!productId) {
      return NextResponse.json(
        { message: "Product ID is required" },
        { status: 400 }
      );
    }

    if (!Number.isInteger(count) || count < 1) {
      return NextResponse.json(
        { message: "Quantity must be a positive integer" },
        { status: 400 }
      );
    }

    const token = await getAuthToken(req);

    if (!token) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${encodeURIComponent(productId)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token: String(token),
        },
        body: JSON.stringify({ count }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Update Cart API Error:", error);

    return NextResponse.json(
      { message: "Failed to update cart" },
      { status: 500 }
    );
  }
}

// حذف المنتج من السلة
export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { productId } = await context.params;

    if (!productId) {
      return NextResponse.json(
        { message: "Product ID is required" },
        { status: 400 }
      );
    }

    const token = await getAuthToken(req);

    if (!token) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${encodeURIComponent(productId)}`,
      {
        method: "DELETE",
        headers: {
          token: String(token),
        },
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Delete Cart Item Error:", error);

    return NextResponse.json(
      { message: "Failed to delete product" },
      { status: 500 }
    );
  }
}
