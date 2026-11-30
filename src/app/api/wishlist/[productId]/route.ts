import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

interface RouteContext {
  params: Promise<{
    productId: string;
  }>;
}

export async function DELETE(
  req: NextRequest,
  context: RouteContext
) {
  try {
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    const userToken = token?.apiToken as string | undefined;

    if (!userToken) {
      return NextResponse.json(
        { message: "Unauthorized. Please login." },
        { status: 401 }
      );
    }

    const { productId } = await context.params;

    if (!productId) {
      return NextResponse.json(
        { message: "Product ID is required" },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v1/wishlist/${encodeURIComponent(productId)}`,
      {
        method: "DELETE",
        headers: {
          token: userToken,
        },
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Remove Wishlist Error:", error);

    return NextResponse.json(
      { message: "Failed to remove product from wishlist" },
      { status: 500 }
    );
  }
}