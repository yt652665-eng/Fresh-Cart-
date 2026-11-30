
"use client";

import type { ProducteType } from "@/src/API/types/FeaturedProducts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
    Eye,
    Heart,
    RefreshCcw,
    ShoppingBag,
    Star,
} from "lucide-react";

import Link from "next/link";
import { toast } from "react-toastify";
import AddBtn from "./AddBtn/AddBtn";

import type {
    WishlistProduct,
    WishlistResponse,
} from "@/src/API/types/wishlistType";

export default function ProductCard({
  product,
}: {
  product: ProducteType;
}) {
  const queryClient = useQueryClient();

  // جلب المنتجات الموجودة في Wishlist
  const { data: wishlist } = useQuery<WishlistResponse>({
    queryKey: ["wishlist"],
    queryFn: async () => {
      const response = await fetch("/api/wishlist");

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to get wishlist");
      }

      return data;
    },

    // عدم إعادة الطلب مع كل ProductCard
    staleTime: 1000 * 60,
  });

  // هل المنتج موجود في المفضلة؟
  const isFavorite =
    wishlist?.data?.some((item) => item._id === product._id) ?? false;

  // إضافة منتج
  const addMutation = useMutation({
    mutationFn: async (productId: string) => {
      const response = await fetch("/api/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      const data: WishlistProduct = await response.json();

      if (!response.ok) {
        throw new Error("Failed to add product");
      }

      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      toast.success("Added to wishlist ❤️");
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  // حذف منتج
  const removeMutation = useMutation({
    mutationFn: async (productId: string) => {
      const response = await fetch(
        `/api/wishlist/${encodeURIComponent(productId)}`,
        {
          method: "DELETE",
        }
      );

      const data: WishlistProduct = await response.json();

      if (!response.ok) {
        throw new Error("Failed to remove product");
      }

      return data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
      toast.success("Removed from wishlist");
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  function handleWishlist() {
    if (addMutation.isPending || removeMutation.isPending) return;

    if (isFavorite) {
      removeMutation.mutate(product._id);
    } else {
      addMutation.mutate(product._id);
    }
  }

  const isWishlistLoading =
    addMutation.isPending || removeMutation.isPending;

  return (
    <div className="mx-auto my-2 transition-all duration-300 hover:-translate-y-2">
      <div className="w-64 rounded-lg border border-gray-200 bg-white p-4 shadow-md">

        {/* Product Image */}
        <div className="relative">

          {/* Discount Badge */}
          {product.priceAfterDiscount && (
            <span className="absolute left-2 top-2 z-10 rounded-full bg-red-500 px-2 py-1 text-xs font-semibold text-white">
              -20%
            </span>
          )}

          {/* Action Buttons */}
          <div className="absolute right-1 top-2 z-10 flex flex-col gap-y-2">

            {/* Wishlist */}
            <button
              type="button"
              onClick={handleWishlist}
              disabled={isWishlistLoading}
              aria-label={
                isFavorite
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              aria-pressed={isFavorite}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow transition-all hover:scale-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Heart
                size={20}
                strokeWidth={2}
                fill={isFavorite ? "currentColor" : "none"}
                className={`transition-colors duration-300 ${
                  isFavorite
                    ? "text-red-500"
                    : "text-gray-600 hover:text-red-500"
                }`}
              />
            </button>

            {/* Compare */}
            <button
              type="button"
              aria-label="Compare"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow transition-all hover:scale-110"
            >
              <RefreshCcw
                size={20}
                strokeWidth={2}
                className="cursor-pointer text-gray-600 transition-colors duration-300 hover:text-green-500"
              />
            </button>

            {/* Quick View */}
            <Link
              href={`/ProductDetails/${product._id}`}
              aria-label="Quick view"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow transition-all hover:scale-110"
            >
              <Eye
                size={20}
                strokeWidth={2}
                className="cursor-pointer text-gray-600 transition-colors duration-300 hover:text-blue-500"
              />
            </Link>
          </div>

          {/* Image */}
          <Link href={`/ProductDetails/${product._id}`}>
            <img
              src={product.imageCover}
              alt={product.title}
              width={300}
              height={270}
              className="h-[270px] w-full cursor-pointer object-contain transition-all duration-500 hover:scale-110"
            />
          </Link>
        </div>

        {/* Product Details */}
        <div className="mt-4">

          {/* Product Name */}
          <h3 className="line-clamp-2 text-base font-medium text-gray-800">
            {product.title}
          </h3>

          {/* Category */}
          <p className="mt-1 text-xs font-medium uppercase text-green-600">
            {product.category.name}
          </p>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={17}
                  fill={
                    index < Math.round(product.ratingsAverage)
                      ? "currentColor"
                      : "none"
                  }
                  className={
                    index < Math.round(product.ratingsAverage)
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>

            <span className="text-sm text-gray-500">
              ({product.ratingsAverage})
            </span>
          </div>

          {/* Price + Cart */}
          <div className="mt-2 flex items-end justify-between">

            <div className="flex flex-col">
              {product.priceAfterDiscount ? (
                <>
                  <span className="text-xl font-semibold text-green-600">
                    {product.priceAfterDiscount} EGP
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    {product.price} EGP
                  </span>
                </>
              ) : (
                <span className="rounded-md p-1 text-xl font-semibold text-blue-600">
                  {product.price} EGP
                </span>
              )}
            </div>

            {/* Add To Cart */}
            <AddBtn
              cls="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white shadow transition-all hover:scale-110 hover:bg-green-700"
              child={<ShoppingBag />}
              productId={product._id}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
