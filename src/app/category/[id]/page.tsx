
import { notFound } from "next/navigation";

import { getSpecificCategory } from "@/src/API/servies/getSpecificCategory";
import { getProductsByCategory } from "@/src/API/servies/getProductsByCategory";

import ProductCard from "@/src/app/_components/ProductCard";

type CategoryPageProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function CategoryPage({
    params,
}: CategoryPageProps) {
    const { id } = await params;

    // Fetch category and its products together
    const [categoryResponse, productsResponse] = await Promise.all([
        getSpecificCategory(id),
        getProductsByCategory(id),
    ]);

    // Check if category exists
    if (!categoryResponse?.data) {
        notFound();
    }

    const category = categoryResponse.data;
    const products = productsResponse.data;

    return (
        <main className="min-h-screen bg-gray-50">

            {/* Category Banner */}

            {/* Category Banner */}
            <section className="relative mx-auto mt-6 max-w-7xl overflow-hidden rounded-2xl bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 px-8 py-12 shadow-lg md:px-14 md:py-16">

                {/* Decorative Circles */}
                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
                <div className="absolute -bottom-24 right-40 h-48 w-48 rounded-full bg-white/10" />

                <div className="relative z-10 flex flex-col items-center justify-between gap-8 md:flex-row">

                    {/* Text */}
                    <div className="text-center md:text-left">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-green-100">
                            FreshCart Collection
                        </p>

                        <h1 className="text-3xl font-extrabold text-white md:text-5xl">
                            {category.name}
                        </h1>

                        <p className="mt-4 max-w-md text-sm leading-7 text-green-50 md:text-base">
                            Explore our collection and discover products selected just for you.
                        </p>

                        <div className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-green-800 shadow transition hover:bg-green-50">
                            Explore Products
                        </div>
                    </div>

                    {/* Category Image */}
                    <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white/15 p-4 ring-1 ring-white/30 md:h-52 md:w-52">
                        <img
                            src={category.image}
                            alt={category.name}
                            className="h-full w-full rounded-full object-cover"
                        />
                    </div>

                </div>
            </section>


            {/* Products Section */}
            <section className="mx-auto max-w-7xl px-4 py-10">

                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {category.name} Products
                    </h2>

                    <span className="text-sm text-gray-500">
                        {products.length} Products
                    </span>
                </div>

                {products.length === 0 ? (
                    <div className="py-16 text-center">
                        <p className="text-lg text-gray-500">
                            No products found in this category.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {products.map((product) => (
                            <ProductCard
                                key={product._id}
                                product={product}
                            />
                        ))}
                    </div>
                )}

            </section>
        </main>
    );
}
