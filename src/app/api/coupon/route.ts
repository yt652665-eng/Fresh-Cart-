
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

const COUPON_CODE = "FRESH20";
const DISCOUNT_PERCENTAGE = 20;
const MINIMUM_CART_PRICE = 1500;

export async function POST(req: NextRequest) {
  try {
    // التأكد إن المستخدم مسجل الدخول
    const token = await getToken({
      req,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token?.apiToken) {
      return NextResponse.json(
        { success: false, message: "Please login first" },
        { status: 401 }
      );
    }

    // قراءة الكوبون
    const body = await req.json();
    const code = String(body.code || "").trim().toUpperCase();

    if (!code) {
      return NextResponse.json(
        { success: false, message: "Please enter a coupon code" },
        { status: 400 }
      );
    }

    // التحقق من اسم الكوبون
    if (code !== COUPON_CODE) {
      return NextResponse.json(
        { success: false, message: "Invalid coupon code" },
        { status: 400 }
      );
    }

    // جلب السلة من RouteMisr
    const cartResponse = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      {
        headers: {
          token: String(token.apiToken),
        },
        cache: "no-store",
      }
    );

    const cartData = await cartResponse.json();

    if (!cartResponse.ok) {
      return NextResponse.json(
        { success: false, message: "Failed to fetch cart" },
        { status: cartResponse.status }
      );
    }

    const totalPrice = Number(cartData?.data?.totalCartPrice ?? 0);

    // التحقق من الحد الأدنى
    if (totalPrice < MINIMUM_CART_PRICE) {
      return NextResponse.json(
        {
          success: false,
          message: `Minimum cart total is ${MINIMUM_CART_PRICE}`,
        },
        { status: 400 }
      );
    }

    // حساب الخصم
    const discount = Number(
      (totalPrice * DISCOUNT_PERCENTAGE / 100).toFixed(2)
    );

    const totalAfterDiscount = Number(
      (totalPrice - discount).toFixed(2)
    );

    return NextResponse.json({
      success: true,
      message: "Coupon applied successfully!",
      coupon: code,
      discountPercentage: DISCOUNT_PERCENTAGE,
      subtotal: totalPrice,
      discount,
      totalAfterDiscount,
    });
  } catch (error) {
    console.error("Coupon Error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
