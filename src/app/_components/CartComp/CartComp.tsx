
"use client";

import { useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { CartResponseType } from "@/src/API/types/cartType";
import {
  ArrowRight,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  MapPin,
  Phone,
  Building2,
  Hash,
  CreditCard,
  LockKeyhole,
  CheckCircle2,
  PackageCheck,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { toast } from "react-toastify";

type CouponData = {
  discount: number;
  totalAfterDiscount: number;
};

type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
  postalCode: string;
};

async function readJsonResponse(response: Response) {
  const text = await response.text();

  try {
    return text ? JSON.parse(text) : {};
  } catch {
    console.error("Non-JSON API response:", {
      url: response.url,
      status: response.status,
      body: text.slice(0, 500),
    });

    throw new Error(
      `The server returned an invalid response (${response.status}).`
    );
  }
}

export default function CardComp() {
  type PaymentMethod = "cash" | "online";

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("cash");

  const queryClient = useQueryClient();

  const [isClearingCart, setIsClearingCart] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponData, setCouponData] = useState<CouponData | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  const [updatingProductId, setUpdatingProductId] =
    useState<string | null>(null);

  const [deletingProductId, setDeletingProductId] =
    useState<string | null>(null);

  const [showCheckout, setShowCheckout] = useState(false);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);

  const [shippingAddress, setShippingAddress] =
    useState<ShippingAddress>({
      details: "",
      phone: "",
      city: "",
      postalCode: "",
    });

  const {
    data: cartData,
    error,
    isLoading,
    refetch,
    isFetching,
  } = useQuery<CartResponseType>({
    queryKey: ["getcart"],
    queryFn: async () => {
      const response = await fetch("/api/cart", {
        cache: "no-store",
      });

      const data = await readJsonResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch cart");
      }

      return data;
    },
  });

  const products = cartData?.data?.products ?? [];
  const totalPrice = Number(cartData?.data?.totalCartPrice ?? 0);
  const totalItems = Number(cartData?.numOfCartItems ?? 0);

  // Shipping settings used by the cart summary.
  const FREE_SHIPPING_LIMIT = 500;
  const SHIPPING_COST = 50;

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_LIMIT - totalPrice
  );

  const shippingCost =
    totalPrice >= FREE_SHIPPING_LIMIT ? 0 : SHIPPING_COST;

  const discountedSubtotal =
    couponData?.totalAfterDiscount ?? totalPrice;

  const finalTotal = discountedSubtotal + shippingCost;

  const shippingProgress = Math.min(
    (totalPrice / FREE_SHIPPING_LIMIT) * 100,
    100
  );

  const isCartBusy =
    Boolean(updatingProductId) ||
    Boolean(deletingProductId) ||
    isClearingCart;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EGP",
    }).format(price);

  // إعادة حساب الكوبون باستخدام إجمالي السلة الحالي
  const refreshCoupon = async (code: string) => {
    const response = await fetch("/api/coupon", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ code }),
    });

    const data = await readJsonResponse(response);

    if (!response.ok) {
      throw new Error(data.message || "Failed to refresh coupon");
    }

    const discount = Number(data.discount);
    const totalAfterDiscount = Number(data.totalAfterDiscount);

    if (
      !Number.isFinite(discount) ||
      !Number.isFinite(totalAfterDiscount)
    ) {
      throw new Error("Invalid coupon response");
    }

    setCouponData({
      discount,
      totalAfterDiscount,
    });
  };

  // تحديث كمية المنتج
  const updateQuantity = async (
    productId: string,
    count: number
  ) => {
    if (count < 1 || isCartBusy || isCreatingOrder) {
      return;
    }

    try {
      setUpdatingProductId(productId);

      const response = await fetch(
        `/api/cart/${encodeURIComponent(productId)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ count }),
        }
      );

      const data = await readJsonResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Failed to update quantity");
      }

      // تحديث بيانات السلة أولاً
      await queryClient.invalidateQueries({
        queryKey: ["getcart"],
      });

      // إعادة حساب الخصم بعد تحديث السلة
      if (couponCode.trim()) {
        try {
          await refreshCoupon(couponCode.trim().toUpperCase());
        } catch (couponError) {
          setCouponData(null);

          toast.error(
            "Cart updated, but coupon needs to be applied again."
          );

          console.error("Coupon refresh error:", couponError);
        }
      }

      toast.success("Cart updated successfully");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );

      console.error("Update quantity error:", err);
    } finally {
      setUpdatingProductId(null);
    }
  };

  // حذف منتج
  const removeProduct = async (productId: string) => {
    if (!productId || isCartBusy || isCreatingOrder) return;

    try {
      setDeletingProductId(productId);

      const response = await fetch(
        `/api/cart/${encodeURIComponent(productId)}`,
        {
          method: "DELETE",
          cache: "no-store",
        }
      );

      const data = await readJsonResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Failed to remove product");
      }

      setCouponData(null);

      await queryClient.invalidateQueries({
        queryKey: ["getcart"],
      });

      toast.success(data.message || "Product removed from cart");
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );

      console.error("Remove product error:", err);
    } finally {
      setDeletingProductId(null);
    }
  };

  // تفريغ السلة
  const clearCart = async () => {
    if (
      products.length === 0 ||
      isCartBusy ||
      isCreatingOrder
    ) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to remove all products from your cart?"
    );

    if (!confirmed) return;

    try {
      setIsClearingCart(true);

      for (const item of products) {
        const response = await fetch(
          `/api/cart/${encodeURIComponent(item.product._id)}`,
          {
            method: "DELETE",
            cache: "no-store",
          }
        );

        const data = await readJsonResponse(response);

        if (!response.ok) {
          throw new Error(
            data.message || `Failed to remove ${item.product.title}`
          );
        }
      }

      setCouponData(null);
      setCouponCode("");
      setShowCheckout(false);

      await queryClient.invalidateQueries({
        queryKey: ["getcart"],
      });

      toast.success("All products removed from cart!");
    } catch (err) {
      await queryClient.invalidateQueries({
        queryKey: ["getcart"],
      });

      toast.error(
        err instanceof Error
          ? err.message
          : "Failed to clear cart"
      );

      console.error("Clear cart error:", err);
    } finally {
      setIsClearingCart(false);
    }
  };

  // تطبيق الكوبون
  const applyCoupon = async () => {
    const code = couponCode.trim().toUpperCase();

    if (!code) {
      toast.error("Please enter a coupon code");
      return;
    }

    if (isApplying || isCartBusy || isCreatingOrder) return;

    try {
      setIsApplying(true);

      await refreshCoupon(code);

      setCouponCode(code);

      toast.success("Coupon applied successfully!");
    } catch (err) {
      setCouponData(null);

      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );

      console.error("Coupon Error:", err);
    } finally {
      setIsApplying(false);
    }
  };

  // إنشاء طلب الدفع عند الاستلام
  const createCashOrder = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isCreatingOrder || isCartBusy) return;

    const cartId = cartData?.data?._id;

    if (!cartId) {
      toast.error("Cart ID not found");
      return;
    }

    if (products.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const { details, phone, city, postalCode } = shippingAddress;

    if (
      !details.trim() ||
      !phone.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      toast.error("Please complete all shipping fields");
      return;
    }

    try {
      setIsCreatingOrder(true);

      const response = await fetch("/api/orders/cash", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartId,
          couponCode: couponData
            ? couponCode.trim().toUpperCase()
            : null,
          shippingAddress: {
            details: details.trim(),
            phone: phone.trim(),
            city: city.trim(),
            postalCode: postalCode.trim(),
          },
        }),
      });

      const data = await readJsonResponse(response);

      if (!response.ok) {
        throw new Error(data.message || "Failed to create order");
      }

      toast.success("Cash order created successfully!");

      setCouponData(null);
      setCouponCode("");
      setShowCheckout(false);

      setShippingAddress({
        details: "",
        phone: "",
        city: "",
        postalCode: "",
      });

      await queryClient.invalidateQueries({
        queryKey: ["getcart"],
      });

      console.log("Created Order:", data);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );

      console.error("Cash Order Error:", err);
    } finally {
      setIsCreatingOrder(false);
    }
  };

  // إنشاء طلب الدفع أونلاين
  const createOnlineOrder = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isCreatingOrder || isCartBusy) return;

    const cartId = cartData?.data?._id;

    if (!cartId) {
      toast.error("Cart ID not found");
      return;
    }

    if (products.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const { details, phone, city } = shippingAddress;

    if (!details.trim() || !phone.trim() || !city.trim()) {
      toast.error("Please complete all shipping fields");
      return;
    }

    try {
      setIsCreatingOrder(true);

      const response = await fetch("/api/order/online", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          cartId,
          shippingAddress: {
            details: details.trim(),
            phone: phone.trim(),
            city: city.trim(),
          },
        }),
      });

      const data = await readJsonResponse(response);

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to create checkout session"
        );
      }

      console.log("Online Checkout Response:", data);

      const paymentUrl =
        data?.session?.url ??
        data?.sessionUrl ??
        data?.url ??
        data?.data?.session?.url ??
        data?.data?.url;

      if (
        typeof paymentUrl !== "string" ||
        !paymentUrl.startsWith("https://")
      ) {
        console.error("Payment URL was not found:", data);

        throw new Error(
          "Payment link was not found in the API response"
        );
      }

      window.location.assign(paymentUrl);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Something went wrong"
      );

      console.error("Online Checkout Error:", err);
    } finally {
      setIsCreatingOrder(false);
    }
  };

  const handleCheckout = (
    event: FormEvent<HTMLFormElement>
  ) => {
    if (paymentMethod === "online") {
      return createOnlineOrder(event);
    }

    return createCashOrder(event);
  };

  // عداد الكمية
  const QuantityCounter = ({
    productId,
    count,
    mobile = false,
  }: {
    productId: string;
    count: number;
    mobile?: boolean;
  }) => {
    const isUpdating = updatingProductId === productId;
    const isDisabled = isCartBusy || isCreatingOrder;

    return (
      <div
        className={`flex w-fit items-center gap-3 rounded-full border border-gray-200 bg-white p-1.5 shadow-sm ${
          mobile ? "" : "mx-auto"
        }`}
      >
        <button
          type="button"
          onClick={() => updateQuantity(productId, count - 1)}
          disabled={count <= 1 || isDisabled}
          aria-label="Decrease quantity"
          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-600 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Minus size={mobile ? 14 : 15} />
        </button>

        <span className="min-w-6 text-center text-sm font-bold text-gray-900">
          {isUpdating ? "…" : count}
        </span>

        <button
          type="button"
          onClick={() => updateQuantity(productId, count + 1)}
          disabled={isDisabled}
          aria-label="Increase quantity"
          className="flex h-8 w-8 items-center justify-center rounded-full bg-green-50 text-green-700 transition hover:bg-green-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus size={mobile ? 14 : 15} />
        </button>
      </div>
    );
  };

  const updateShippingField = (
    field: keyof ShippingAddress,
    value: string
  ) => {
    setShippingAddress((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  if (isLoading) {
    return (
      <section className="min-h-screen bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-6xl animate-pulse">
          <div className="mx-auto mb-10 h-9 w-56 rounded-lg bg-gray-200" />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="h-96 rounded-2xl bg-white lg:col-span-2" />
            <div className="h-80 rounded-2xl bg-white" />
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-gray-50 px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="mb-4 text-red-500">{error.message}</p>

          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-[#F7F9F7] px-4 py-6 sm:px-8 sm:py-10">
        <div className="mx-auto max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs font-medium text-gray-400 sm:text-sm"
          >
            <Link href="/" className="transition hover:text-green-700">
              Home
            </Link>

            <ArrowRight className="h-3.5 w-3.5" />

            <span className="text-gray-700">Shopping cart</span>
          </nav>

          <section className="relative overflow-hidden rounded-3xl border border-green-100 bg-white shadow-[0_25px_70px_-35px_rgba(22,101,52,0.18)]">
            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-green-100/70 blur-[90px]" />

            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-emerald-50 blur-[100px]" />

            <div className="relative grid items-center gap-12 px-6 py-14 sm:px-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:py-24">
              <div className="text-center lg:text-left">
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                  Your cart is empty.
                  <br className="hidden sm:block" />

                  <span className="text-green-700">
                    Start with something you'll love.
                  </span>
                </h1>

                <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-gray-500 sm:text-base lg:mx-0">
                  Items you add will show up here, ready for checkout.
                  Browse our collection and find something special for you.
                </p>

                <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
                  <Link
                    href="/"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-green-700 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-green-700/20 transition hover:bg-green-800"
                  >
                    Start Shopping

                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-200 bg-white px-7 py-3.5 text-sm font-semibold text-green-800 transition hover:border-green-400 hover:bg-green-50"
                  >
                    Explore Products
                  </Link>
                </div>

                <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-gray-100 pt-7 text-xs font-medium text-gray-500 lg:justify-start">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-green-700" />
                    Secure checkout
                  </li>

                  <li className="flex items-center gap-2">
                    <Truck className="h-4 w-4 text-green-700" />
                    Reliable delivery
                  </li>

                  <li className="flex items-center gap-2">
                    <RefreshCw className="h-4 w-4 text-green-700" />
                    Easy returns
                  </li>
                </ul>
              </div>

              <div
                className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
                aria-hidden="true"
              >
                <div className="absolute inset-0 rounded-full border border-green-100" />
                <div className="absolute inset-6 rounded-full border border-green-100/70" />
                <div className="absolute inset-12 rounded-full bg-gradient-to-br from-green-100 to-emerald-50" />

                <div className="relative flex h-32 w-32 -rotate-3 items-center justify-center rounded-[2rem] border border-green-100 bg-white shadow-[0_24px_40px_-20px_rgba(21,128,61,0.3)] sm:h-36 sm:w-36">
                  <ShoppingBag
                    className="h-20 w-20 text-green-700 sm:h-24 sm:w-24"
                    strokeWidth={1.3}
                  />
                </div>

                <div className="absolute right-3 top-10 flex h-10 w-10 items-center justify-center rounded-xl border border-green-100 bg-white text-green-600 shadow-md sm:right-5">
                  <span className="text-xl">✦</span>
                </div>

                <div className="absolute bottom-10 left-3 flex h-9 w-9 items-center justify-center rounded-full border border-green-100 bg-white shadow-md sm:left-5">
                  <span className="h-2 w-2 rounded-full bg-green-600" />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#f7f9f7] px-4 py-10 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-700 text-white shadow-sm">
              <ShoppingBag size={30} />
            </div>

            <h1 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
              Shopping Cart
            </h1>
          </div>

          <p className="mt-3 text-gray-500">
            You have{" "}
            <span className="font-bold text-green-700">{totalItems} item</span>
            {totalItems !== 1 ? "s" : ""} in your cart
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-5 md:px-7">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-gray-900">
                  Cart Items
                </h2>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  {totalItems} Items
                </span>
              </div>

              <button
                type="button"
                onClick={clearCart}
                disabled={isCartBusy || isCreatingOrder}
                className="inline-flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={16} />
                {isClearingCart ? "Clearing Cart..." : "Clear Cart"}
              </button>
            </div>

            {/* Product Items */}
            <div className="divide-y divide-gray-100 px-4 md:px-6">
              {products.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
                >
                  {/* Product Image */}
                  <div className="flex shrink-0 items-center gap-4">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="h-28 w-28 rounded-2xl border border-gray-100 bg-white object-contain p-2"
                    />

                    <div className="min-w-0 sm:hidden">
                      <h3 className="font-bold text-gray-900">
                        {item.product.title}
                      </h3>
                      <p className="mt-2 font-bold text-green-700">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="min-w-0 flex-1">
                    <h3 className="hidden font-bold text-gray-900 sm:block sm:text-lg">
                      {item.product.title}
                    </h3>

                    <p className="mt-2 text-sm text-green-700">
                      {item.product.category?.name ?? "Product"}
                    </p>

                    <p className="mt-3 font-bold text-green-700">
                      {formatPrice(item.price)}
                      <span className="ml-2 text-xs font-normal text-gray-400">
                        per unit
                      </span>
                    </p>

                    <span className="mt-3 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      ✓ In Stock
                    </span>
                  </div>

                  {/* Quantity and Total */}
                  <div className="flex flex-wrap items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <QuantityCounter
                      productId={item.product._id}
                      count={item.count}
                      mobile
                    />

                    <div className="text-right">
                      <p className="text-xs text-gray-400">Total</p>
                      <p className="font-bold text-gray-900">
                        {formatPrice(item.count * item.price)}
                      </p>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    onClick={() => removeProduct(item.product._id)}
                    disabled={isCartBusy || isCreatingOrder}
                    aria-label={`Remove ${item.product.title}`}
                    title="Remove product"
                    className="flex h-10 w-10 items-center justify-center self-end rounded-xl border border-red-100 bg-red-50 text-red-500 transition hover:bg-red-100 disabled:opacity-40 sm:self-center"
                  >
                    {deletingProductId === item.product._id ? (
                      <span className="text-xs">...</span>
                    ) : (
                      <Trash2 size={18} />
                    )}
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 p-5 md:px-7">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-green-600"
              >
                <ArrowRight size={17} className="rotate-180" />
                Continue Shopping
              </Link>

              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching || isCartBusy || isCreatingOrder}
                className="rounded-full bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-200 disabled:opacity-50"
              >
                {isFetching ? "Updating..." : "Update Cart"}
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-6">
            {/* Green Header */}
            <div className="bg-gradient-to-r from-green-700 to-green-800 p-6 text-white">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <LockKeyhole size={20} />
                Order Summary
              </h2>

              <p className="mt-2 text-sm text-green-100">
                {totalItems} item{totalItems !== 1 ? "s" : ""} in your cart
              </p>
            </div>

            <div className="p-6">
              {/* Free Shipping Progress */}
              <div className="rounded-xl bg-amber-50 p-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Truck size={20} className="shrink-0 text-orange-500" />

                  {remainingForFreeShipping > 0 ? (
                    <span>
                      Add{" "}
                      <strong>
                        {formatPrice(remainingForFreeShipping)}
                      </strong>{" "}
                      for free shipping
                    </span>
                  ) : (
                    <span className="font-semibold text-green-700">
                      You've unlocked free shipping!
                    </span>
                  )}
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-orange-100">
                  <div
                    className="h-full rounded-full bg-orange-500 transition-all duration-500"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Price Details */}
              <div className="mt-6 space-y-4 border-b border-dashed border-gray-200 pb-5">
                <div className="flex justify-between text-sm text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">
                    {formatPrice(totalPrice)}
                  </span>
                </div>

                {couponData && (
                  <div className="flex justify-between text-sm text-green-700">
                    <span>Discount</span>
                    <span>-{formatPrice(couponData.discount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm text-gray-500">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900">
                    {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                  </span>
                </div>
              </div>

              {/* Final Total */}
              <div className="flex items-center justify-between py-5">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-2xl font-extrabold text-gray-900">
                  {formatPrice(finalTotal)}
                </span>
              </div>

            {/* Coupon Section */}
            <div className="border-t border-gray-100 pt-5">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <Tag size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    Have a coupon?
                  </h3>

                  <p className="text-xs text-gray-400">
                    Enter your code to get a discount
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(event) => {
                    setCouponCode(event.target.value);

                    if (couponData) {
                      setCouponData(null);
                    }
                  }}
                  placeholder="Try FRESH20"
                  disabled={isCartBusy || isCreatingOrder}
                  className="min-w-0 flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 disabled:bg-gray-50"
                />

                <button
                  type="button"
                  onClick={applyCoupon}
                  disabled={
                    isApplying ||
                    isCartBusy ||
                    isCreatingOrder
                  }
                  className="rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                >
                  {isApplying ? "Applying..." : "Apply"}
                </button>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl bg-green-50 p-4">
                <Tag size={19} className="mt-0.5 shrink-0 text-green-600" />

                <p className="text-sm leading-6 text-green-800">
                  Use code <strong>FRESH20</strong> and get
                  <strong> 20% OFF </strong>
                  when your order reaches
                  <strong> 1,500 EGP </strong>
                  or more!
                </p>
              </div>

              {couponData && (
                <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-green-600" />

                    <p className="font-semibold text-green-700">
                      Coupon applied successfully!
                    </p>
                  </div>

                  <p className="mt-1 text-sm text-green-700">
                    You saved {formatPrice(couponData.discount)}
                  </p>
                </div>
              )}
            </div>

            {/* Checkout Button / Form */}
            {!showCheckout ? (
              <button
                type="button"
                onClick={() => setShowCheckout(true)}
                disabled={
                  !products.length ||
                  isCartBusy ||
                  isCreatingOrder
                }
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-700 py-4 font-bold text-white shadow-lg shadow-green-600/20 transition hover:from-green-700 hover:to-green-800 disabled:opacity-50"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>
            ) : (
              <form
                onSubmit={handleCheckout}
                className="mt-7 overflow-hidden rounded-2xl border border-gray-100 bg-white"
              >
                {/* Form Header */}
                <div className="border-b border-gray-100 bg-green-50/70 p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                      <PackageCheck size={22} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        Delivery Information
                      </h3>

                      <p className="mt-0.5 text-xs text-gray-500">
                        Where should we deliver your order?
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-green-700">
                    <LockKeyhole size={14} />
                    Your information is sent securely.
                  </div>
                </div>

                <div className="space-y-4 p-5">
                  {/* Address */}
                  <div>
                    <label
                      htmlFor="shipping-details"
                      className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                    >
                      <MapPin size={16} className="text-green-600" />
                      Full Address
                    </label>

                    <textarea
                      id="shipping-details"
                      required
                      minLength={5}
                      value={shippingAddress.details}
                      onChange={(event) =>
                        updateShippingField("details", event.target.value)
                      }
                      placeholder="Street name, building number, apartment..."
                      rows={3}
                      disabled={isCreatingOrder}
                      className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10 disabled:opacity-60"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="shipping-phone"
                      className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                    >
                      <Phone size={16} className="text-green-600" />
                      Phone Number
                    </label>

                    <input
                      id="shipping-phone"
                      required
                      type="tel"
                      autoComplete="tel"
                      value={shippingAddress.phone}
                      onChange={(event) =>
                        updateShippingField("phone", event.target.value)
                      }
                      placeholder="Enter your phone number"
                      disabled={isCreatingOrder}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10 disabled:opacity-60"
                    />
                  </div>

                  {/* City + Postal Code */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="shipping-city"
                        className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                      >
                        <Building2 size={16} className="text-green-600" />
                        City
                      </label>

                      <input
                        id="shipping-city"
                        required
                        type="text"
                        autoComplete="address-level2"
                        value={shippingAddress.city}
                        onChange={(event) =>
                          updateShippingField("city", event.target.value)
                        }
                        placeholder="Your city"
                        disabled={isCreatingOrder}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10 disabled:opacity-60"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="shipping-postal"
                        className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700"
                      >
                        <Hash size={16} className="text-green-600" />
                        Postal Code
                      </label>

                      <input
                        id="shipping-postal"
                        required
                        type="text"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        value={shippingAddress.postalCode}
                        onChange={(event) =>
                          updateShippingField(
                            "postalCode",
                            event.target.value
                          )
                        }
                        placeholder="Postal code"
                        disabled={isCreatingOrder}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10 disabled:opacity-60"
                      />
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Payment Method
                      </h4>

                      <p className="mt-1 text-xs text-gray-500">
                        Choose how you want to pay for your order.
                      </p>
                    </div>

                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        paymentMethod === "cash"
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={paymentMethod === "cash"}
                        onChange={() => setPaymentMethod("cash")}
                        disabled={isCreatingOrder}
                        className="h-4 w-4 accent-green-600"
                      />

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-green-700">
                        <Wallet size={20} />
                      </div>

                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">
                          Cash on Delivery
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>

                      {paymentMethod === "cash" && (
                        <CheckCircle2 size={20} className="text-green-600" />
                      )}
                    </label>

                    <label
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        paymentMethod === "online"
                          ? "border-green-600 bg-green-50"
                          : "border-gray-200 hover:border-green-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={paymentMethod === "online"}
                        onChange={() => setPaymentMethod("online")}
                        disabled={isCreatingOrder}
                        className="h-4 w-4 accent-green-600"
                      />

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-green-700">
                        <CreditCard size={20} />
                      </div>

                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">
                          Online Payment
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          Continue to the secure payment page.
                        </p>
                      </div>

                      {paymentMethod === "online" && (
                        <CheckCircle2 size={20} className="text-green-600" />
                      )}
                    </label>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isCreatingOrder || isCartBusy}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-semibold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isCreatingOrder ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Processing Your Order...
                      </>
                    ) : (
                      <>
                        {paymentMethod === "cash"
                          ? "Confirm Cash Order"
                          : "Continue to Payment"}

                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    disabled={isCreatingOrder}
                    className="w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    Back to Cart
                  </button>

                  <p className="text-center text-xs leading-5 text-gray-400">
                    By confirming, you agree to submit your order using Cash
                    on Delivery.
                  </p>
                </div>
              </form>
            )}

            {/* Security Info */}
            <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <ShieldCheck size={18} className="text-green-600" />
                Secure and safe checkout
              </div>

              <div className="flex items-center gap-3 text-xs text-gray-500">
                <Truck size={18} className="text-green-600" />
                Free shipping on your order
              </div>
            </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
