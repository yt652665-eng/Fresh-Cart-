
import { Mail, MapPin, Phone, ShoppingCart } from "lucide-react";
import Link from "next/link";
import {
  FaCreditCard,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-gray-300 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 pb-12 border-b border-slate-800">

          {/* معلومات المتجر */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white px-4 py-2 rounded-lg inline-block">
              <span className="text-xl font-bold text-emerald-600 flex items-center gap-2">
                <ShoppingCart className="w-6 h-6" />
                FreshCart
              </span>
            </div>

            <p className="text-sm text-gray-400 leading-relaxed pr-4">
              FreshCart is your one-stop destination for quality products.
              From fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>

            <div className="space-y-2 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <Phone className="text-emerald-500" />
                +1 (800) 123-4567
              </p>

              <p className="flex items-center gap-2">
                <Mail className="text-emerald-500" />
                support@freshcart.com
              </p>

              <p className="flex items-center gap-2">
                <MapPin className="text-emerald-500" />
                123 Commerce Street, New York, NY 10001
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-white transition-colors">
                <FaFacebookF size={14} />
              </a>

              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-white transition-colors">
                <FaTwitter size={14} />
              </a>

              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-white transition-colors">
                <FaInstagram size={14} />
              </a>

              <a href="#" className="w-9 h-9 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-white transition-colors">
                <FaYoutube size={14} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base">Shop</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="/products" className="hover:text-emerald-400 transition-colors">All Products</Link></li>
              <li><Link href="/all-categories" className="hover:text-emerald-400 transition-colors">Categories</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Brands</Link></li>
              <li><Link href="/electronics" className="hover:text-emerald-400 transition-colors">Electronics</Link></li>
              <li><Link href="/men-fashion" className="hover:text-emerald-400 transition-colors">Men's Fashion</Link></li>
              <li><Link href="/women-fashion" className="hover:text-emerald-400 transition-colors">Women's Fashion</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base">Account</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="/Login" className="hover:text-emerald-400 transition-colors">My Account</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Order History</Link></li>
              <li><Link href="/WishList" className="hover:text-emerald-400 transition-colors">Wishlist</Link></li>
              <li><Link href="/Cart" className="hover:text-emerald-400 transition-colors">Shopping Cart</Link></li>
              <li><Link href="/Login" className="hover:text-emerald-400 transition-colors">Sign In</Link></li>
              <li><Link href="/Register" className="hover:text-emerald-400 transition-colors">Create Account</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base">Support</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Shipping Info</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Returns & Refunds</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base">Legal</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-emerald-400 transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>

        </div>

        {/* حقوق النشر وطرق الدفع */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-500 gap-4">
          <p>© 2026 FreshCart. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <FaCreditCard /> Visa
            </span>
            <span className="flex items-center gap-1.5">
              <FaCreditCard /> Mastercard
            </span>
            <span className="flex items-center gap-1.5">
              <FaCreditCard /> PayPal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
  