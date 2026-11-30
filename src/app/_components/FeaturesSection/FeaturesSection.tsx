import React from 'react';
import { Truck, ShieldCheck, RotateCcw, Headset } from 'lucide-react';

export default function FeaturesSection() {
    return (
        <div className="py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Free Shipping */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                        <Truck className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-900">Free Shipping</h4>
                        <p className="text-xs text-gray-500 mt-0.5">On orders over 500 EGP</p>
                    </div>
                </div>

                {/* Secure Payment */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 flex-shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-900">Secure Payment</h4>
                        <p className="text-xs text-gray-500 mt-0.5">100% secure transactions</p>
                    </div>
                </div>

                {/* Easy Returns */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500 flex-shrink-0">
                        <RotateCcw className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-900">Easy Returns</h4>
                        <p className="text-xs text-gray-500 mt-0.5">14-day return policy</p>
                    </div>
                </div>

                {/* 24/7 Support */}
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-all">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 flex-shrink-0">
                        <Headset className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-sm font-bold text-gray-900">24/7 Support</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Dedicated support team</p>
                    </div>
                </div>

            </div>
        </div>
    );
}