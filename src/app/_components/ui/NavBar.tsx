
"use client";

import { signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  Gift,
  Headset,
  Heart,
  LogOut,
  Mail,
  Phone,
  Search,
  ShoppingCart,
  Truck,
  UserRound,
  X,
} from "lucide-react";

import FreshCartLogo from "@/public/freshcart-logo.svg";

import { CartResponseType } from "@/src/API/types/cartType";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/src/app/_components/ui/navigation-menu";
import { useQuery } from "@tanstack/react-query";

const categories = [
  { title: "All Categories", href: "/all-categories" },
  { title: "Electronics", href: "/electronics" },
  { title: "Women's Fashion", href: "/women-fashion" },
  { title: "Men's Fashion", href: "/men-fashion" },
  { title: "Beauty & Health", href: "/beauty-health" },
];

export default function NavigationMenuDemo() {
  const {
    data: cartData,
    error,
  } = useQuery<CartResponseType>({
    queryKey: ["getcart"],
    queryFn: async () => {
      const response = await fetch("/api/cart");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch cart");
      }

      return data;
    },
  });


  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const { data: session, status } = useSession();
  const router = useRouter();

  const isLoggedIn = status === "authenticated";
  const isLoading = status === "loading";

  const handleLogOut = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await signOut({ redirect: false });
      setIsMenuOpen(false);
      router.replace("/Login");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* ================= TOP BAR ================= */}
      <div className="hidden w-full items-center justify-between border-b border-gray-200 px-6 py-2 text-sm font-bold lg:flex">
        {/* Left Side */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Truck size={18} className="text-green-600" />
            <span className="text-gray-400">
              Free Shipping on Orders 500 EGP
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Gift size={18} className="text-green-600" />
            <span className="text-gray-400">
              New Arrivals Daily
            </span>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <Phone size={16} className="text-green-600" />
            <span className="text-gray-500">
              +20 100 000 0000
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Mail size={16} className="text-green-600" />
            <span className="text-gray-500">
              support@freshcart.com
            </span>
          </div>

          <div className="h-5 w-px bg-gray-300" />

          {/* Authentication Links */}
          {isLoading ? (
            <div className="h-8 w-28 animate-pulse rounded-full bg-gray-100" />
          ) : isLoggedIn ? (
            <div className="flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-3 py-1.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-600 text-white">
                <UserRound size={16} />
              </div>

              <span className="text-sm font-medium text-gray-500">
                Hi,
              </span>

              <span className="max-w-32 truncate text-sm font-bold text-green-700">
                {session?.user?.name || "User"}
              </span>
            </div>
          ) : (
            <>
              <Link
                href="/Login"
                className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-50"
              >
                Sign in
              </Link>

              <Link
                href="/Register"
                className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-700"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* ================= MAIN NAVBAR ================= */}
      <nav className="sticky top-0 z-40 w-full border-b border-gray-100 bg-white/90 px-4 py-4 backdrop-blur-md lg:px-6">
        {/* Mobile Header */}
        <div className="flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 transition hover:bg-gray-100 hover:text-green-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="18" x2="20" y2="18" />
            </svg>
          </button>

          <Link href="/" aria-label="FreshCart Home">
            <Image
              src={FreshCartLogo}
              alt="FreshCart Logo"
              className="h-9 w-auto"
              priority
            />
          </Link>

          {isLoggedIn ? (
            <Link
              href="/Cart"
              aria-label="Shopping Cart"
              className="flex h-10 w-10 items-center justify-center text-gray-700 transition hover:text-green-600"
            >
              <ShoppingCart size={24} />
            </Link>
          ) : (
            <Link
              href="/Register"
              aria-label="Sign up"
              className="flex h-10 w-10 items-center justify-center text-green-700 transition hover:text-green-600"
            >
              <UserRound size={24} />
            </Link>
          )}
        </div>

        {/* Desktop Navbar */}
        <div className="hidden w-full items-center justify-between gap-5 lg:flex">
          {/* Logo */}
          <Link href="/" aria-label="FreshCart Home">
            <Image
              src={FreshCartLogo}
              alt="FreshCart Logo"
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* Search */}
          <div className="flex items-center">
            <div className="flex h-10 w-72 items-center rounded-full border border-gray-200 bg-white px-2 shadow-sm transition-colors focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100 xl:w-80">
              <input
                type="text"
                placeholder="Search for products, brands, and more..."
                aria-label="Search products"
                className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm outline-none"
              />

              <button
                type="button"
                aria-label="Search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 text-white transition-colors hover:bg-green-700"
              >
                <Search size={17} />
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {isLoggedIn && (
                <>
                  {/* Home */}
                  <NavigationMenuItem>
                    <NavigationMenuLink
                      render={
                        <Link
                          href="/"
                          className="rounded-lg px-3 py-2 text-base font-bold transition-colors hover:text-green-600"
                        >
                          Home
                        </Link>
                      }
                    />
                  </NavigationMenuItem>

                  {/* Shop */}
                  <NavigationMenuItem>
                    <NavigationMenuLink
                      render={
                        <Link
                          href="/shop"
                          className="rounded-lg px-3 py-2 text-base font-bold transition-colors hover:text-green-600"
                        >
                          Shop
                        </Link>
                      }
                    />
                  </NavigationMenuItem>

                  {/* Categories */}
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="rounded-lg px-3 py-2 text-base font-bold transition-colors hover:text-green-600">
                      Categories
                    </NavigationMenuTrigger>

                    <NavigationMenuContent>
                      <ul className="grid w-64 gap-1 p-2">
                        {categories.map((category) => (
                          <li key={category.title}>
                            <NavigationMenuLink
                              render={
                                <Link
                                  href={category.href}
                                  className="block rounded-lg px-4 py-3 text-sm transition-colors hover:bg-green-50 hover:text-green-700"
                                >
                                  {category.title}
                                </Link>
                              }
                            />
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  {/* Brands */}
                  <NavigationMenuItem>
                    <NavigationMenuLink
                      render={
                        <Link
                          href="/brands"
                          className="rounded-lg px-3 py-2 text-base font-bold transition-colors hover:text-green-600"
                        >
                          Brands
                        </Link>
                      }
                    />
                  </NavigationMenuItem>
                </>
              )}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Support */}
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
              <Headset size={21} />
            </div>

            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-green-700">
                Support
              </span>
              <span className="text-xs font-semibold text-black">
                24/7 Help
              </span>
            </div>
          </div>

          {/* User Actions */}
          <div className="flex shrink-0 items-center gap-3">
            {isLoading ? (
              <div className="h-9 w-20 animate-pulse rounded-full bg-gray-100" />
            ) : isLoggedIn ? (
              <>
                <Link
                  href="/WishList"
                  aria-label="Wishlist"
                  className="text-gray-700 transition-colors hover:text-green-700"
                >
                  <Heart size={24} />
                </Link>

                <Link
                  href="/Cart"
                  aria-label="Shopping Cart"
                  className="text-gray-700 transition-colors hover:text-green-700"
                >
                  <div className="relative">
                    <ShoppingCart size={24} />

                    <span className="absolute -top-2 right-4 bg-red-500 rounded-full text-white font-bold text-sm w-4 h-4 flex items-center justify-center">
                      {cartData?.numOfCartItems}
                    </span>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={handleLogOut}
                  disabled={isLoggingOut}
                  className="flex items-center gap-2 rounded-full bg-red-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <LogOut size={18} />
                  {isLoggingOut ? "Logging out..." : "Log Out"}
                </button>
              </>
            ) : (
              <Link
                href="/Register"
                className="flex items-center gap-2 rounded-full bg-green-700 px-5 py-2.5 font-semibold text-white transition-colors hover:bg-green-600"
              >
                <UserRound size={20} />
                Sign Up
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* ================= MOBILE MENU DRAWER ================= */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 bg-black/50"
            onClick={closeMobileMenu}
          />

          {/* Drawer */}
          <div className="relative flex h-full w-full max-w-xs flex-col bg-white shadow-xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
              <Link href="/" onClick={closeMobileMenu}>
                <Image
                  src={FreshCartLogo}
                  alt="FreshCart Logo"
                  className="h-8 w-auto"
                />
              </Link>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100 hover:text-green-600"
              >
                <X size={24} />
              </button>
            </div>

            {/* Drawer Links */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="flex flex-col gap-5">
                {isLoading ? (
                  <div className="h-6 w-full animate-pulse rounded bg-gray-100" />
                ) : isLoggedIn ? (
                  <>
                    <p className="border-b border-gray-100 pb-3 text-sm text-gray-500">
                      Welcome, {session?.user?.name || "User"}
                    </p>

                    <Link
                      href="/"
                      onClick={closeMobileMenu}
                      className="text-lg font-bold text-gray-800 transition hover:text-green-600"
                    >
                      Home
                    </Link>

                    <Link
                      href="/shop"
                      onClick={closeMobileMenu}
                      className="text-lg font-bold text-gray-800 transition hover:text-green-600"
                    >
                      Shop
                    </Link>

                    {/* Categories */}
                    <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
                      <span className="text-sm font-semibold text-gray-400">
                        Categories
                      </span>

                      {categories.map((category) => (
                        <Link
                          key={category.title}
                          href={category.href}
                          onClick={closeMobileMenu}
                          className="pl-2 text-base font-medium text-gray-700 transition hover:text-green-600"
                        >
                          {category.title}
                        </Link>
                      ))}
                    </div>

                    <Link
                      href="/brands"
                      onClick={closeMobileMenu}
                      className="border-t border-gray-100 pt-4 text-lg font-bold text-gray-800 transition hover:text-green-600"
                    >
                      Brands
                    </Link>

                    <Link
                      href="/WishList"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2 text-gray-700 transition hover:text-green-600"
                    >
                      <Heart size={20} />
                      Wishlist
                    </Link>

                    <Link
                      href="/Cart"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-2 text-gray-700 transition hover:text-green-600"
                    >
                      <ShoppingCart size={20} />
                      Cart
                    </Link>
                  </>
                ) : (
                  <>
                    <Link
                      href="/Login"
                      onClick={closeMobileMenu}
                      className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 font-semibold text-gray-700 transition hover:border-green-600 hover:text-green-700"
                    >
                      <UserRound size={20} />
                      Sign in
                    </Link>

                    <Link
                      href="/Register"
                      onClick={closeMobileMenu}
                      className="flex items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3 font-semibold text-white transition hover:bg-green-600"
                    >
                      <UserRound size={20} />
                      Sign up
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="flex flex-col gap-4 border-t border-gray-200 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Headset size={21} />
                </div>

                <div className="flex flex-col">
                  <span className="text-sm font-bold text-green-700">
                    Support
                  </span>
                  <span className="text-xs text-gray-500">
                    24/7 Help
                  </span>
                </div>
              </div>

              {isLoggedIn && (
                <button
                  type="button"
                  onClick={handleLogOut}
                  disabled={isLoggingOut}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
                >
                  <LogOut size={20} />
                  {isLoggingOut ? "Logging out..." : "Log Out"}
                </button>
              )}

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Phone size={14} className="text-green-600" />
                +20 100 000 0000
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Mail size={14} className="text-green-600" />
                support@freshcart.com
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
