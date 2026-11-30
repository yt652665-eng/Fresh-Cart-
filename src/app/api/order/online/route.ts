
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

export async function POST(req: NextRequest) {
  try {
    // التحقق من تسجيل الدخول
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

    // قراءة البيانات
    const body = await req.json();

    const { cartId, shippingAddress } = body as {
      cartId: string;
      shippingAddress: ShippingAddress;
    };

    // التحقق من البيانات
    if (!cartId || !shippingAddress) {
      return NextResponse.json(
        { message: "Cart ID and shipping address are required" },
        { status: 400 }
      );
    }

    const { details, phone, city } = shippingAddress;

    if (!details?.trim() || !phone?.trim() || !city?.trim()) {
      return NextResponse.json(
        { message: "Please complete all shipping address fields" },
        { status: 400 }
      );
    }

    // رابط الرجوع لموقعك
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // إنشاء رابط Checkout
    const checkoutUrl = new URL(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${encodeURIComponent(cartId)}`
    );

    checkoutUrl.searchParams.set("url", baseUrl);

    // إرسال الطلب إلى RouteMisr
    const response = await fetch(checkoutUrl.toString(), {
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
        },
      }),
      cache: "no-store",
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Online Checkout Error:", error);

    return NextResponse.json(
      { message: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
