
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Heart,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Star,
  Package,
  HeartOff,
} from "lucide-react";
import { toast } from "react-toastify";

import type {
  WishlistResponse,
  WishlistProduct,
} from "@/src/API/types/wishlistType";

async function getWishlist(): Promise<WishlistResponse> {
  const response = await fetch("/api/wishlist", {
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to load wishlist");
  }

  return data;
}

async function removeWishlistProduct(productId: string) {
  const response = await fetch(`/api/wishlist/${productId}`, {
    method: "DELETE",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to remove product");
  }

  return data;
}

function WishlistCard({
  product,
  onRemove,
  isRemoving,
}: {
  product: WishlistProduct;
  onRemove: (id: string) => void;
  isRemoving: boolean;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Product Image */}
      <div className="relative flex h-64 items-center justify-center overflow-hidden bg-gray-50 p-5">
        <Link
          href={`/ProductDetails/${product._id}`}
          className="relative h-full w-full"
        >
          <img
            src={product.imageCover}
            alt={product.title}
            sizes="(max-width: 768px) 100vw, 25vw"
            className="object-contain transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <span className="absolute left-4 top-4 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          In Wishlist
        </span>

        <button
          type="button"
          onClick={() => onRemove(product._id)}
          disabled={isRemoving}
          aria-label="Remove from wishlist"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:bg-red-500 hover:text-white disabled:opacity-50"
        >
          <Heart size={19} fill="currentColor" />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-green-700">
          {product.brand?.name || "FreshCart"}
        </p>

        <Link href={`/ProductDetails/${product._id}`}>
          <h2 className="line-clamp-2 min-h-12 text-base font-semibold leading-6 text-gray-800 transition hover:text-green-700">
            {product.title}
          </h2>
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-green-700">
            {product.price} <span className="text-sm">EGP</span>
          </span>

          <div className="flex items-center gap-1 text-sm text-amber-500">
            <Star size={15} fill="currentColor" />
            <span className="font-semibold text-gray-600">
              {product.ratingsAverage?.toFixed(1) ?? "0.0"}
            </span>
          </div>
        </div>

        <div className="my-4 h-px bg-gray-100" />

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center gap-1.5">
            <Package size={15} />
            {product.quantity > 0 ? "Available" : "Out of stock"}
          </span>

          <span>
            {product.quantity > 0
              ? `${product.quantity} available`
              : "Unavailable"}
          </span>
        </div>

        <div className="mt-5 flex gap-2">
          <Link
            href={`/ProductDetails/${product._id}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-700 px-3 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
          >
            View Product
            <ArrowRight size={16} />
          </Link>

          <button
            type="button"
            onClick={() => onRemove(product._id)}
            disabled={isRemoving}
            aria-label="Remove product"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-500 transition hover:border-red-500 hover:bg-red-500 hover:text-white disabled:opacity-50"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function WishlistPage() {
  const queryClient = useQueryClient();

  const {
    data: wishlist,
    isLoading,
    isError,
    error,
  } = useQuery<WishlistResponse, Error>({
    queryKey: ["wishlist"],
    queryFn: getWishlist,
  });

  const removeMutation = useMutation({
    mutationFn: removeWishlistProduct,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["wishlist"],
      });

      toast.success("Product removed from wishlist");
    },

    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const products = wishlist?.data ?? [];

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 px-4 py-14 text-white">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-28 right-1/3 h-72 w-72 rounded-full bg-white/10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-2 text-sm text-green-100">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-white">Wishlist</span>
          </div>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="rounded-xl bg-white/15 p-3 backdrop-blur-sm">
                  <Heart size={28} />
                </div>
                <h1 className="text-3xl font-bold sm:text-4xl">
                  My Wishlist
                </h1>
              </div>

              <p className="max-w-xl text-sm leading-6 text-green-50 sm:text-base">
                Keep your favorite products in one place and find them
                whenever you need them.
              </p>
            </div>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-6 py-4 backdrop-blur-sm">
              <Heart size={24} />
              <div>
                <p className="text-2xl font-bold">
                  {wishlist?.count ?? 0}
                </p>
                <p className="text-xs text-green-100">
                  Saved Products
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="h-64 bg-gray-200" />
                <div className="space-y-4 p-5">
                  <div className="h-3 w-1/3 rounded bg-gray-200" />
                  <div className="h-5 rounded bg-gray-200" />
                  <div className="h-5 w-1/2 rounded bg-gray-200" />
                  <div className="h-10 rounded bg-gray-200" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-red-100 bg-white px-6 py-16 text-center shadow-sm">
            <HeartOff size={45} className="mx-auto mb-4 text-red-400" />
            <h2 className="text-xl font-bold text-gray-800">
              Something went wrong
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              {error.message}
            </p>
            <button
              onClick={() =>
                queryClient.invalidateQueries({
                  queryKey: ["wishlist"],
                })
              }
              className="mt-6 rounded-xl bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-600"
            >
              Try Again
            </button>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-gray-100 bg-white px-6 py-20 text-center shadow-sm">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-50">
              <HeartOff size={42} className="text-green-700" />
            </div>

            <h2 className="text-2xl font-bold text-gray-800">
              Your Wishlist is Empty
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              You haven't saved any products yet. Explore our collection
              and add your favorite products to your wishlist.
            </p>

            <Link
              href="/"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-7 py-3 font-semibold text-white shadow-md transition hover:bg-green-600"
            >
              <ShoppingBag size={18} />
              Explore Products
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Your Favorite Products
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Here are the products you saved for later.
                </p>
              </div>

              <span className="text-sm font-medium text-gray-500">
                Showing {products.length} products
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <WishlistCard
                  key={product._id}
                  product={product}
                  onRemove={(id) => removeMutation.mutate(id)}
                  isRemoving={
                    removeMutation.isPending &&
                    removeMutation.variables === product._id
                  }
                />
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
