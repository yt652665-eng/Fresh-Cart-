import NavBar from "@/src/app/_components/ui/NavBar";
const FeaturedProducts = lazy(() => import('@/src/app/_components/ui/FeaturedProducts'));
import Slider, { SlideItem } from "@/src/app/_components/slider/Slider";
const FeaturesSection = lazy(() => import('@/src/app/_components/FeaturesSection/FeaturesSection'));
const BannersSection = lazy(() => import('@/src/app/_components/BannersSection/BannersSection'));
const ShopCategory = lazy(() => import('@/src/app/_components/ShopCategory/ShopCategory'));
import img from "@/public/banner-4.jpeg";
import Loading from "@/src/loading/loading"
import { Suspense, lazy } from "react";

export default function Home() {
  const sliderData: SlideItem[] = [
    {
      image: img.src,
      title: "Premium Quality Guaranteed",
      description: "Fresh from farm to your table.",
      primaryBtnText: "Shop Now",
      secondaryBtnText: "Learn More",
      textColor: "text-blue-700",
    },
    {
      image: img.src,
      title: "Fresh products Delivered to your Door",
      description: "Get 20% for your Frist order",
      primaryBtnText: "Shop Now",
      secondaryBtnText: "View Deals",
      textColor: "text-green-500",
    },
    {
      image: img.src,
      title: "Fast an free Delivery",
      description: "Same day Delivery avilable",
      primaryBtnText: "Order Now",
      secondaryBtnText: "Delivery info",
      textColor: "text-pink-700",
    },
  ];

  return (
    <div>
      <NavBar />
      <div className="container mx-auto px-4 py-4">
        <Slider
          SpaceBetween={1}
          SlidesPerView={1}
          SlidesList={sliderData}
        />
      </div>
      <FeaturesSection />
      <Suspense fallback={<Loading />}>
        <BannersSection />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <ShopCategory />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <FeaturedProducts />
      </Suspense>
    </div>
  );
}