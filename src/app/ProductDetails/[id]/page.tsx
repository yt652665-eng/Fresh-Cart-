
"use client";

import Loading from "@/src/loading/loading";
import React, { useState, useEffect } from "react";
import AddBtn from "@/src/app/_components/AddBtn/AddBtn";
import Link from "next/link";
import { ProductDetailsApi } from "@/src/API/servies/FeaturedProductsApi";

import {
    Star,
    ShoppingCart,
    Zap,
    Heart,
    Share2,
    Truck,
    RotateCcw,
    ShieldCheck,
    Minus,
    Plus,
    FileText,
    CheckCircle,
    Send,
    Headphones,
    Phone,
    MapPin,
    Mail,
} from "lucide-react";

import {
    useQuery,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import type {
    WishlistResponse,
    WishlistProduct,
} from "@/src/API/types/wishlistType";

import { toast } from "react-toastify";

import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaYoutube,
    FaCreditCard,
} from "react-icons/fa";

interface Review {
    id: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
}

interface PageProps {
    params: Promise<{ id: string }>;
}

export default function ProductDetailsPage({ params }: PageProps) {
    const [product, setProduct] = useState<any>(null);
    const [quantity, setQuantity] = useState<number>(1);
    const [selectedImage, setSelectedImage] = useState<string>("");
    const [activeTab, setActiveTab] = useState<
        "details" | "reviews" | "shipping"
    >("details");

    const [reviews, setReviews] = useState<Review[]>([
        {
            id: "1",
            userName: "Sarah M.",
            rating: 5,
            comment: "Great quality and fast delivery! Very satisfied with this purchase.",
            date: "2026-02-10",
        },
        {
            id: "2",
            userName: "Ahmed K.",
            rating: 4,
            comment: "Material is good and fits perfectly as described.",
            date: "2026-02-12",
        },
    ]);

    const [newRating, setNewRating] = useState<number>(5);
    const [hoverRating, setHoverRating] = useState<number>(0);
    const [newComment, setNewComment] = useState<string>("");
    const [newUserName, setNewUserName] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // React Query
    const queryClient = useQueryClient();

    // جلب الـ Wishlist
    const { data: wishlist } = useQuery<WishlistResponse>({
        queryKey: ["wishlist"],
        queryFn: async () => {
            const res = await fetch("/api/wishlist");

            if (!res.ok) {
                throw new Error("Failed to fetch wishlist");
            }

            return res.json();
        },
    });

    // جلب تفاصيل المنتج
    useEffect(() => {
        let isMounted = true;

        async function fetchData() {
            try {
                setIsLoading(true);

                const resolvedParams = await params;
                const data = await ProductDetailsApi(resolvedParams.id);

                if (!isMounted) return;

                setProduct(data);

                if (data?.imageCover) {
                    setSelectedImage(data.imageCover);
                }
            } catch (error) {
                console.error("Error fetching product details:", error);
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        fetchData();

        return () => {
            isMounted = false;
        };
    }, [params]);

    // تحديد ID المنتج
    const productId = product?._id || product?.id;

    // هل المنتج موجود في Wishlist؟
    const isFavorite =
        wishlist?.data?.some(
            (item: WishlistProduct) => item._id === productId
        ) ?? false;

    // إضافة المنتج إلى Wishlist
    const addToWishlist = useMutation({
        mutationFn: async (id: string) => {
            const res = await fetch("/api/wishlist", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    productId: id,
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(
                    data.message || "Failed to add product to Wishlist"
                );
            }

            return data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wishlist"],
            });

            toast.success("Product added to Wishlist!");
        },

        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    // حذف المنتج من Wishlist
    const removeFromWishlist = useMutation({
        mutationFn: async (id: string) => {
            const res = await fetch(
                `/api/wishlist/${encodeURIComponent(id)}`,
                {
                    method: "DELETE",
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error(
                    data.message || "Failed to remove product from Wishlist"
                );
            }

            return data;
        },

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["wishlist"],
            });

            toast.success("Product removed from Wishlist!");
        },

        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    // زر إضافة أو حذف Wishlist
    const handleWishlist = () => {
        if (!productId) return;

        if (isFavorite) {
            removeFromWishlist.mutate(productId);
        } else {
            addToWishlist.mutate(productId);
        }
    };

    const isWishlistLoading =
        addToWishlist.isPending || removeFromWishlist.isPending;

    const ratingStats = [
        { stars: 5, percentage: 25 },
        { stars: 4, percentage: 60 },
        { stars: 3, percentage: 25 },
        { stars: 2, percentage: 5 },
        { stars: 1, percentage: 5 },
    ];

    if (isLoading) {
        return <Loading />;
    }

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-gray-500 text-lg font-medium">
                    Product not found.
                </p>
            </div>
        );
    }

    const currentPrice = Number(
        product?.priceAfterDiscount || product?.price || 0
    );

    const maxAvailable = product?.quantity || 220;

    const handleDecrease = () => {
        if (quantity > 1) {
            setQuantity((prev) => prev - 1);
        }
    };

    const handleIncrease = () => {
        if (quantity < maxAvailable) {
            setQuantity((prev) => prev + 1);
        }
    };

    const handleAddToCart = () => {
        console.log("Adding to cart:", {
            productId: product._id || product.id,
            quantity,
        });
    };

    const handleAddReview = (e: React.FormEvent) => {
        e.preventDefault();

        if (!newComment.trim() || !newUserName.trim()) return;

        const createdReview: Review = {
            id: Date.now().toString(),
            userName: newUserName,
            rating: newRating,
            comment: newComment,
            date: new Date().toISOString().split("T")[0],
        };

        setReviews((prev) => [createdReview, ...prev]);
        setNewComment("");
        setNewUserName("");
        setNewRating(5);
    };

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col justify-between">
            <div className="py-8">
                <div className="container mx-auto px-4 max-w-[1400px]">
                    <div className="flex flex-wrap -mx-4">

                        {/* قسم الصور */}
                        <div className="w-full lg:w-5/12 px-4 mb-8 lg:mb-0">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <img
                                    src={selectedImage || product.imageCover}
                                    alt={product.title || "Product Image"}
                                    className="w-full h-auto object-cover rounded-xl mb-5 max-h-[550px] transition-all duration-300"
                                />

                                {product.images &&
                                    product.images.length > 0 && (
                                        <div className="flex gap-4 overflow-x-auto py-2 justify-start">
                                            <img
                                                src={product.imageCover}
                                                alt="Cover"
                                                onClick={() =>
                                                    setSelectedImage(
                                                        product.imageCover
                                                    )
                                                }
                                                className={`w-20 h-20 object-cover rounded-xl border-2 cursor-pointer transition-all ${selectedImage ===
                                                    product.imageCover
                                                    ? "border-emerald-600 ring-4 ring-emerald-600/20 scale-105"
                                                    : "border-gray-200 hover:opacity-80"
                                                    }`}
                                            />

                                            {product.images.map(
                                                (
                                                    imageSrc: string,
                                                    index: number
                                                ) => (
                                                    <img
                                                        key={index}
                                                        src={imageSrc}
                                                        alt={`${product.title} ${index + 1}`}
                                                        onClick={() =>
                                                            setSelectedImage(
                                                                imageSrc
                                                            )
                                                        }
                                                        className={`w-20 h-20 object-cover rounded-xl border-2 cursor-pointer transition-all ${selectedImage ===
                                                            imageSrc
                                                            ? "border-emerald-600 ring-4 ring-emerald-600/20 scale-105"
                                                            : "border-gray-200 hover:opacity-80"
                                                            }`}
                                                    />
                                                )
                                            )}
                                        </div>
                                    )}
                            </div>
                        </div>

                        {/* تفاصيل المنتج */}
                        <div className="w-full lg:w-7/12 px-4">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">

                                <div className="flex items-center gap-3 mb-4">
                                    {product.category?.name && (
                                        <span className="bg-emerald-50 text-emerald-700 text-sm px-4 py-1.5 rounded-full font-semibold">
                                            {product.category.name}
                                        </span>
                                    )}

                                    {product.brand?.name && (
                                        <span className="bg-gray-100 text-gray-700 text-sm px-4 py-1.5 rounded-full font-semibold">
                                            {product.brand.name}
                                        </span>
                                    )}
                                </div>

                                <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
                                    {product.title}
                                </h1>

                                <div className="flex items-center gap-3 mb-5">
                                    <div className="flex text-amber-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-5 h-5 ${i <
                                                    Math.floor(
                                                        product.ratingsAverage ||
                                                        3.9
                                                    )
                                                    ? "fill-current"
                                                    : "text-gray-300"
                                                    }`}
                                            />
                                        ))}
                                    </div>

                                    <span className="text-base text-gray-700 font-semibold">
                                        {product.ratingsAverage || 3.9}{" "}
                                        <span className="text-gray-400">
                                            Based on{" "}
                                            {product.ratingsQuantity ||
                                                reviews.length}{" "}
                                            reviews
                                        </span>
                                    </span>
                                </div>

                                <div className="flex items-baseline gap-4 mb-4">
                                    <span className="text-4xl font-extrabold text-gray-900">
                                        {currentPrice} EGP
                                    </span>

                                    {product.priceAfterDiscount && (
                                        <span className="text-xl text-gray-400 line-through font-medium">
                                            {product.price} EGP
                                        </span>
                                    )}
                                </div>

                                <div className="mb-6">
                                    <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 text-sm px-4 py-1.5 rounded-full font-semibold">
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                        In Stock
                                    </span>
                                </div>

                                <hr className="border-gray-100 my-6" />

                                <p className="text-base text-gray-600 mb-6 leading-relaxed">
                                    {product.description}
                                </p>

                                {/* الكمية */}
                                <div className="mb-3">
                                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                                        Quantity
                                    </label>

                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center border border-gray-300 rounded-md select-none">
                                            <button
                                                type="button"
                                                onClick={handleDecrease}
                                                disabled={quantity <= 1}
                                                className="p-3 text-gray-500 hover:text-red-800 active:bg-red-100 disabled:opacity-30 transition-colors"
                                            >
                                                <Minus className="w-3.5 h-3.5" />
                                            </button>

                                            <span className="px-3 py-0.5 text-xs font-semibold text-gray-800 min-w-[30px] text-center">
                                                {quantity}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={handleIncrease}
                                                disabled={
                                                    quantity >= maxAvailable
                                                }
                                                className="p-3 text-gray-500 hover:text-green-800 active:bg-green-100 disabled:opacity-30 transition-colors"
                                            >
                                                <Plus className="w-3.5 h-3.5" />
                                            </button>
                                        </div>

                                        <span className="text-xs text-red-500 font-medium">
                                            {maxAvailable} available
                                        </span>
                                    </div>
                                </div>

                                {/* السعر الإجمالي */}
                                <div className="bg-gray-50 rounded-xl p-5 flex justify-between items-center mb-6 border border-gray-200">
                                    <span className="text-base text-gray-700 font-semibold">
                                        Total Price:
                                    </span>

                                    <span className="text-2xl font-black text-emerald-600">
                                        {(currentPrice * quantity).toFixed(2)}{" "}
                                        EGP
                                    </span>
                                </div>

                                {/* أزرار الشراء */}
                                <div className="flex w-full gap-4 mb-4">
                                    <AddBtn
                                        productId={product._id}
                                        quantity={quantity}
                                        cls="w-full flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-base py-4 px-6 rounded-xl transition-all shadow-md hover:shadow-lg"
                                        child={
                                            <>
                                                <ShoppingCart className="w-6 h-6" />
                                                Add to Cart
                                            </>
                                        }
                                    />
                                </div>

                                {/* Wishlist و Share */}
                                <div className="flex gap-3 mb-8">
                                    <button
                                        type="button"
                                        onClick={handleWishlist}
                                        disabled={
                                            !productId || isWishlistLoading
                                        }
                                        className={`flex-1 flex items-center justify-center gap-2 border-2 font-semibold py-3 px-5 rounded-xl transition-all text-sm disabled:opacity-50 ${isFavorite
                                            ? "border-red-500 text-red-500 bg-red-50"
                                            : "border-gray-200 hover:border-red-500 hover:text-red-500 hover:bg-red-50 text-gray-700"
                                            }`}
                                    >
                                        <Heart
                                            className={`w-5 h-5 ${isFavorite
                                                ? "fill-current text-red-500"
                                                : ""
                                                }`}
                                        />

                                        {isWishlistLoading
                                            ? "Loading..."
                                            : isFavorite
                                                ? "Remove from Wishlist"
                                                : "Add to Wishlist"}
                                    </button>

                                    <button
                                        type="button"
                                        className="flex items-center justify-center border-2 border-gray-200 hover:bg-gray-100 text-gray-700 p-3 rounded-xl transition-all"
                                    >
                                        <Share2 className="w-5 h-5" />
                                    </button>
                                </div>

                                {/* مميزات المنتج */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-gray-100">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                            <Truck className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900">
                                                Free Delivery
                                            </h4>
                                            <p className="text-xs text-gray-500">
                                                Orders over $50
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                            <RotateCcw className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900">
                                                30 Days Return
                                            </h4>
                                            <p className="text-xs text-gray-500">
                                                Money back
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                            <ShieldCheck className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-gray-900">
                                                Secure Payment
                                            </h4>
                                            <p className="text-xs text-gray-500">
                                                100% Protected
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* قسم التبويبات */}
                    <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex border-b border-gray-200 bg-gray-50/60 text-base font-semibold text-gray-600 overflow-x-auto">

                            <button
                                onClick={() => setActiveTab("details")}
                                className={`flex items-center gap-3 px-8 py-4 border-b-2 text-base transition-all whitespace-nowrap ${activeTab === "details"
                                    ? "border-emerald-600 bg-emerald-50 text-emerald-600 font-bold shadow-sm"
                                    : "border-transparent hover:text-gray-900 hover:bg-gray-100/50"
                                    }`}
                            >
                                <FileText className="w-5 h-5" />
                                Product Details
                            </button>

                            <button
                                onClick={() => setActiveTab("reviews")}
                                className={`flex items-center gap-3 px-8 py-4 border-b-2 text-base transition-all whitespace-nowrap ${activeTab === "reviews"
                                    ? "border-emerald-600 bg-emerald-50 text-emerald-600 font-bold shadow-sm"
                                    : "border-transparent hover:text-gray-900 hover:bg-gray-100/50"
                                    }`}
                            >
                                <Star className="w-5 h-5" />
                                Reviews ({reviews.length})
                            </button>

                            <button
                                onClick={() => setActiveTab("shipping")}
                                className={`flex items-center gap-3 px-8 py-4 border-b-2 text-base transition-all whitespace-nowrap ${activeTab === "shipping"
                                    ? "border-emerald-600 bg-emerald-50 text-emerald-600 font-bold shadow-sm"
                                    : "border-transparent hover:text-gray-900 hover:bg-gray-100/50"
                                    }`}
                            >
                                <Truck className="w-5 h-5" />
                                Shipping & Returns
                            </button>
                        </div>

                        <div className="p-8">
                            {activeTab === "details" && (
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                                        About this Product
                                    </h3>

                                    <p className="text-base text-gray-600 mb-6 leading-relaxed">
                                        {product.description}
                                    </p>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-gray-50/80 p-5 rounded-xl border border-gray-200">
                                            <h4 className="text-base font-bold text-gray-900 mb-4">
                                                Product Information
                                            </h4>

                                            <div className="space-y-3 text-sm">
                                                <div className="flex justify-between text-gray-600 pb-2 border-b border-gray-200/60">
                                                    <span>Category</span>
                                                    <span className="font-semibold text-gray-900">
                                                        {product.category?.name || "N/A"}
                                                    </span>
                                                </div>

                                                <div className="flex justify-between text-gray-600 pb-2 border-b border-gray-200/60">
                                                    <span>Subcategory</span>
                                                    <span className="font-semibold text-gray-900">
                                                        {product.subcategory?.[0]?.name || "N/A"}
                                                    </span>
                                                </div>

                                                <div className="flex justify-between text-gray-600 pb-2 border-b border-gray-200/60">
                                                    <span>Brand</span>
                                                    <span className="font-semibold text-gray-900">
                                                        {product.brand?.name || "N/A"}
                                                    </span>
                                                </div>

                                                <div className="flex justify-between text-gray-600">
                                                    <span>Items Sold</span>
                                                    <span className="font-semibold text-gray-900">
                                                        {product.sold || 0} sold
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50/80 p-5 rounded-xl border border-gray-200">
                                            <h4 className="text-base font-bold text-gray-900 mb-4">
                                                Key Features
                                            </h4>

                                            <ul className="space-y-3 text-sm text-gray-700">
                                                <li className="flex items-center gap-3">
                                                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                                                    Premium Quality Product
                                                </li>
                                                <li className="flex items-center gap-3">
                                                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                                                    100% Authentic Guarantee
                                                </li>
                                                <li className="flex items-center gap-3">
                                                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                                                    Fast & Secure Packaging
                                                </li>
                                                <li className="flex items-center gap-3">
                                                    <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                                                    Quality Tested
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "reviews" && (
                                <div className="space-y-10">
                                    {/* إحصائيات التقييم */}
                                    <div className="bg-white p-6 md:p-8 rounded-2xl border border-gray-200 shadow-sm">
                                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                                            <div className="md:col-span-3 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-gray-200 pb-6 md:pb-0 md:pr-6">
                                                <span className="text-6xl font-extrabold text-slate-900 tracking-tight">
                                                    3.9
                                                </span>

                                                <div className="flex text-amber-400 gap-1 my-3">
                                                    <Star className="w-5 h-5 fill-current" />
                                                    <Star className="w-5 h-5 fill-current" />
                                                    <Star className="w-5 h-5 fill-current" />
                                                    <Star className="w-5 h-5 fill-current" />
                                                    <Star className="w-5 h-5 text-gray-300" />
                                                </div>

                                                <span className="text-sm font-medium text-slate-500">
                                                    Based on {reviews.length} reviews
                                                </span>
                                            </div>

                                            <div className="md:col-span-9 space-y-3">
                                                {ratingStats.map((item) => (
                                                    <div
                                                        key={item.stars}
                                                        className="flex items-center gap-4 text-xs font-semibold text-slate-600"
                                                    >
                                                        <span className="w-12 text-right whitespace-nowrap">
                                                            {item.stars} star
                                                        </span>

                                                        <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                                                            <div
                                                                className="h-full bg-amber-400 rounded-full transition-all duration-500"
                                                                style={{
                                                                    width: `${item.percentage}%`,
                                                                }}
                                                            ></div>
                                                        </div>

                                                        <span className="w-10 text-right text-slate-500">
                                                            {item.percentage}%
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                        <div className="lg:col-span-7 space-y-4">
                                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                                Customer Reviews

                                                <span className="text-sm font-semibold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full">
                                                    {reviews.length}
                                                </span>
                                            </h3>

                                            {reviews.length === 0 ? (
                                                <p className="text-gray-500 py-4">
                                                    No reviews yet. Be the first to review this product!
                                                </p>
                                            ) : (
                                                reviews.map((review) => (
                                                    <div
                                                        key={review.id}
                                                        className="bg-gray-50 p-5 rounded-xl border border-gray-200/80 hover:border-gray-300 transition-all"
                                                    >
                                                        <div className="flex items-center justify-between mb-2">
                                                            <div className="flex items-center gap-2">
                                                                <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                                                                    {review.userName.charAt(0).toUpperCase()}
                                                                </div>

                                                                <span className="text-sm font-bold text-gray-900">
                                                                    {review.userName}
                                                                </span>
                                                            </div>

                                                            <span className="text-xs text-gray-400">
                                                                {review.date}
                                                            </span>
                                                        </div>

                                                        <div className="flex text-amber-400 mb-2">
                                                            {[...Array(5)].map((_, i) => (
                                                                <Star
                                                                    key={i}
                                                                    className={`w-4 h-4 ${i < review.rating
                                                                        ? "fill-current"
                                                                        : "text-gray-300"
                                                                        }`}
                                                                />
                                                            ))}
                                                        </div>

                                                        <p className="text-sm text-gray-600 leading-relaxed">
                                                            {review.comment}
                                                        </p>
                                                    </div>
                                                ))
                                            )}
                                        </div>

                                        {/* نموذج إضافة تقييم */}
                                        <div className="lg:col-span-5">
                                            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
                                                <h3 className="text-lg font-bold text-gray-900 mb-4">
                                                    Leave a Review
                                                </h3>

                                                <form
                                                    onSubmit={handleAddReview}
                                                    className="space-y-4"
                                                >
                                                    <div>
                                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                                            Your Name
                                                        </label>

                                                        <input
                                                            type="text"
                                                            value={newUserName}
                                                            onChange={(e) =>
                                                                setNewUserName(e.target.value)
                                                            }
                                                            placeholder="Enter your name"
                                                            required
                                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-white"
                                                        />
                                                    </div>

                                                    <div>
                                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                                            Rating
                                                        </label>

                                                        <div className="flex gap-1 text-amber-400">
                                                            {[1, 2, 3, 4, 5].map((star) => (
                                                                <Star
                                                                    key={star}
                                                                    className={`w-6 h-6 cursor-pointer transition-colors ${star <= (hoverRating || newRating)
                                                                        ? "fill-current"
                                                                        : "text-gray-300"
                                                                        }`}
                                                                    onMouseEnter={() => setHoverRating(star)}
                                                                    onMouseLeave={() => setHoverRating(0)}
                                                                    onClick={() => setNewRating(star)}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                                                            Comment
                                                        </label>

                                                        <textarea
                                                            value={newComment}
                                                            onChange={(e) =>
                                                                setNewComment(e.target.value)
                                                            }
                                                            placeholder="Write your review here..."
                                                            rows={3}
                                                            required
                                                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-sm bg-white"
                                                        ></textarea>
                                                    </div>

                                                    <button
                                                        type="submit"
                                                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 text-sm"
                                                    >
                                                        <Send className="w-4 h-4" />
                                                        Submit Review
                                                    </button>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "shipping" && (
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                                        Shipping & Returns Information
                                    </h3>

                                    <p className="text-base text-gray-600 mb-4 leading-relaxed">
                                        We offer fast and reliable shipping options. Standard delivery typically takes 3-5 business days. Free shipping is available on all orders over $50.
                                    </p>

                                    <p className="text-base text-gray-600 leading-relaxed">
                                        If you are not entirely satisfied with your purchase, you have 30 days to return it for a full refund. Items must be unused and in their original packaging.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* قسم المميزات */}
            <div className="bg-[#f0fdf4] py-8 border-t border-emerald-100">
                <div className="container mx-auto px-4 max-w-[1400px]">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {/* Free Shipping */}
                        <div className="p-5 rounded-2xl shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                            <div className="w-14 h-14 rounded-xl bg-emerald-100/80 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                <Truck className="w-7 h-7" />
                            </div>
                            <div>
                                <h4 className="text-base font-bold text-gray-900">
                                    Free Shipping
                                </h4>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    On orders over 500 EGP
                                </p>
                            </div>
                        </div>

                        {/* Easy Returns */}
                        <div className="p-5 rounded-2xl shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                            <div className="w-14 h-14 rounded-xl bg-emerald-100/80 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                <RotateCcw className="w-7 h-7" />
                            </div>
                            <div>
                                <h4 className="text-base font-bold text-gray-900">
                                    Easy Returns
                                </h4>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    14-day return policy
                                </p>
                            </div>
                        </div>

                        {/* Secure Payment */}
                        <div className="p-5 rounded-2xl shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                            <div className="w-14 h-14 rounded-xl bg-emerald-100/80 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                <ShieldCheck className="w-7 h-7" />
                            </div>
                            <div>
                                <h4 className="text-base font-bold text-gray-900">
                                    Secure Payment
                                </h4>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    100% secure checkout
                                </p>
                            </div>
                        </div>

                        {/* 24/7 Support */}
                        <div className="p-5 rounded-2xl shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                            <div className="w-14 h-14 rounded-xl bg-emerald-100/80 flex items-center justify-center text-emerald-600 flex-shrink-0">
                                <Headphones className="w-7 h-7" />
                            </div>
                            <div>
                                <h4 className="text-base font-bold text-gray-900">
                                    24/7 Support
                                </h4>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Contact us anytime
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
