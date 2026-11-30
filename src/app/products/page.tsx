
import FeaturedProductsApi from "@/src/API/servies/FeaturedProductsApi";
import ProductCard from "../_components/ProductCard";
import type { ProducteType } from "@/src/API/types/FeaturedProducts";

export default async function ProductsPage() {
  const products: ProducteType[] = await FeaturedProductsApi();

  return (
    <main className="min-h-screen bg-gray-50">

      <div className="container mx-auto max-w-7xl px-4 py-10">

        {/* Green Title Box */}
        <div className="bg-emerald-700 rounded-2xl p-7 md:p-10 mb-8 shadow-md">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white">
            All Products
          </h1>

          <p className="text-emerald-100 mt-2">
            Discover our fresh collection of products
          </p>
        </div>

        {/* Products Box */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-8">

          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product: ProducteType) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-16">
              No products found.
            </p>
          )}

        </section>
      </div>
    </main>
  );
}
