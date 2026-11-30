
import Link from "next/link";

export default function BannersSection() {
  return (
    <div className="py-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* البانر الأول: الفواكه العضوية */}
        <div className="relative bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-3xl p-8 md:p-10 text-white overflow-hidden shadow-md flex flex-col justify-between">
          <div>
            <span className="inline-block bg-white/20 backdrop-blur-md text-xs font-extrabold px-3 py-1 rounded-full mb-4">
              🔥 Deal of the Day
            </span>

            <h3 className="text-2xl md:text-3xl font-extrabold mb-2 tracking-tight">
              Fresh Organic Fruits
            </h3>

            <p className="text-emerald-100 text-sm font-extrabold mb-6">
              Get up to 40% off on selected organic fruits
            </p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-black">40% OFF</span>

              <span className="text-xs bg-black/20 px-2.5 py-1 rounded-lg font-extrabold">
                Use code: <span className="font-black">ORGANIC40</span>
              </span>
            </div>
          </div>

          <Link
            href="/products"
            className="bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-lg px-6 py-3 rounded-xl transition-all shadow-sm flex items-center gap-2 w-fit"
          >
            Shop Now →
          </Link>
        </div>

        {/* البانر الثاني: الخضروات المميزة */}
        <div className="relative bg-gradient-to-r from-amber-500 to-rose-500 rounded-3xl p-8 md:p-10 text-white overflow-hidden shadow-md flex flex-col justify-between">
          <div>
            <span className="inline-block bg-white/20 backdrop-blur-md text-xs font-extrabold px-3 py-1 rounded-full mb-4">
              ✨ New Arrivals
            </span>

            <h3 className="text-2xl md:text-3xl font-extrabold mb-2 tracking-tight">
              Exotic Vegetables
            </h3>

            <p className="text-orange-100 text-sm font-extrabold mb-6">
              Discover our latest collection of premium vegetables
            </p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-black">25% OFF</span>

              <span className="text-xs bg-black/20 px-2.5 py-1 rounded-lg font-extrabold">
                Use code: <span className="font-black">FRESH25</span>
              </span>
            </div>
          </div>

          <Link
            href="/products"
            className="bg-white text-rose-900 hover:bg-orange-50 font-extrabold text-lg px-6 py-3 rounded-xl transition-all shadow-sm flex items-center gap-2 w-fit"
          >
            Explore Now →
          </Link>
        </div>

      </div>
    </div>
  );
}
