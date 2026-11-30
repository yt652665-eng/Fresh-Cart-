import FeaturedProductsApi from "@/src/API/servies/FeaturedProductsApi"
import ProductCard from "../ProductCard"
import type { ProducteType } from "@/src/API/types/FeaturedProducts"
export default async function FeaturedProducts() {

  const products: ProducteType[] = await FeaturedProductsApi()
  return (
    <div>
      <div className="flex items-center gap-4 my-6">
        <div className="w-[10px] h-[37px] bg-emerald-800 rounded-full ms-2"></div>
        <h3 className="text-4xl mb-3 font-extrabold text-gray-800 whitespace-nowrap">
          Featured <span className="text-green-700">Products</span>
        </h3>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {products.map((product: ProducteType) => <ProductCard key={product._id} product={product} />)}
      </div>
    </div>
  )
}