
import CategoryApi from "@/src/API/servies/CategoryApi";
import Link from "next/link";

export default async function ShopCategory() {
  const categories = await CategoryApi();

  return (
    <div>
      <div className="my-6 flex items-center gap-4">
        <div className="ms-2 h-[37px] w-[10px] rounded-full bg-emerald-800"></div>

        <h3 className="mb-3 whitespace-nowrap text-4xl font-extrabold text-gray-800">
          Shop By <span className="text-green-700">Category</span>
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories?.map((category: any) => (
          <Link
            key={category._id}
            href={`/category/${category._id}`}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-100 bg-white py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            {/* Category Image */}
            <div className="relative flex h-24 items-center justify-center px-3">
              <img
                src={category.image}
                alt={category.name}
                className="h-20 w-20 rounded-full border border-slate-200 object-cover shadow-sm transition-transform duration-300 group-hover:scale-110"
              />

              {/* Badge for top categories */}
              {category.name.toLowerCase().includes("top") && (
                <div className="absolute right-3 top-1 rounded-full border border-red-200 bg-red-100 px-1.5 py-0.5 text-[9px] font-bold text-red-700 shadow-sm">
                  TOP
                </div>
              )}
            </div>

            {/* Category Info */}
            <div className="px-3 pb-1 pt-2 text-center">
              <h3 className="mb-0.5 truncate text-sm font-bold text-slate-800 transition-colors group-hover:text-green-700">
                {category.name}
              </h3>

              <p className="text-[11px] font-medium capitalize text-slate-500">
                {category.slug}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
