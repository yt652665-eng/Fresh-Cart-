
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
  postalCode: string;
};

export async function POST(req: NextRequest) {
  try {
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token?.apiToken) {
      return NextResponse.json(
        { message: "Please login first" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { cartId, shippingAddress } = body as {
      cartId: string;
      shippingAddress: ShippingAddress;
    };

    if (!cartId || !shippingAddress) {
      return NextResponse.json(
        { message: "Cart ID and shipping address are required" },
        { status: 400 }
      );
    }

    const { details, phone, city, postalCode } = shippingAddress;

    if (!details?.trim() || !phone?.trim() || !city?.trim() || !postalCode?.trim()) {
      return NextResponse.json(
        { message: "Please complete all shipping address fields" },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://ecommerce.routemisr.com/api/v2/orders/${encodeURIComponent(cartId)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: String(token.apiToken),
        },
        body: JSON.stringify({
          shippingAddress: {
            details,
            phone,
            city,
            postalCode,
          },
        }),
        cache: "no-store",
      }
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Create Cash Order Error:", error);

    return NextResponse.json(
      { message: "Failed to create cash order" },
      { status: 500 }
    );
  }
}