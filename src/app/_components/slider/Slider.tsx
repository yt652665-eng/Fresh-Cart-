"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export type SlideItem = {
    image: string;
    title: string;
    description: string;
    primaryBtnText?: string;
    secondaryBtnText?: string;
    textColor?: string;
    overlayColor?: string;
}

type SliderType = {
    SpaceBetween: number;
    SlidesPerView: number;
    SlidesList?: SlideItem[];
}

export default function Slider({ SpaceBetween, SlidesPerView, SlidesList = [] }: SliderType) {
    if (!SlidesList || !Array.isArray(SlidesList)) {
        return null; 
    }

    return (
        <div className="relative w-full group rounded-2xl shadow-lg custom-slider-container">
            <Swiper
                modules={[Keyboard, Navigation, Pagination, Autoplay]}
                keyboard={{ enabled: true, onlyInViewport: true }}
                navigation={{ nextEl: '.swiper-button-next-custom', prevEl: '.swiper-button-prev-custom' }}
                pagination={{ clickable: true, el: '.swiper-pagination-custom' }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={true}
                spaceBetween={SpaceBetween}
                slidesPerView={SlidesPerView}
                className="w-full h-[450px]"
            >
                {SlidesList.map((slide, index) => (
                    <SwiperSlide key={index} className="relative w-full h-full">
                        <img 
                            src={slide.image} 
                            alt={slide.title} 
                            className="w-full h-full object-cover" 
                        />
                        
                        <div className={`absolute inset-0 ${slide.overlayColor || 'bg-emerald-600/70'} flex flex-col justify-center px-12 md:px-20 z-10`}>
                            
                            {/* العنوان والوصف ثوابت باللون الأبيض والرمادي الفاتح */}
                            <h2 className="text-3xl md:text-5xl font-bold mb-3 max-w-lg leading-tight text-white">
                                {slide.title}
                            </h2>
                            <p className="text-sm md:text-base mb-6 max-w-md text-gray-100">
                                {slide.description}
                            </p>
                            
                            <div className="flex gap-4">
                                {slide.primaryBtnText && (
                                    /* هنا تم تطبيق الـ textColor على كتابة الزر الأول، ولو مش موجود هياخد اللون الافتراضي text-emerald-900 */
                                    <button className={`bg-white font-bold px-6 py-2.5 rounded-lg hover:bg-emerald-50 transition-all shadow-md cursor-pointer ${slide.textColor || 'text-emerald-900'}`}> 
                                        {slide.primaryBtnText}
                                    </button>
                                )}
                                {slide.secondaryBtnText && (
                                    <button className="border-2 border-white text-white font-bold px-6 py-2.5 rounded-lg hover:bg-white/10 transition-all cursor-pointer">
                                        {slide.secondaryBtnText}
                                    </button>
                                )}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* أزرار التنقل بيضاء */}
            <button className="swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-emerald-800 flex items-center justify-center shadow-md transition-all cursor-pointer backdrop-blur-sm">❮</button>
            <button className="swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/20 hover:bg-white text-white hover:text-emerald-800 flex items-center justify-center shadow-md transition-all cursor-pointer backdrop-blur-sm">❯</button>

            {/* النقاط السفلية */}
            <div className="swiper-pagination-custom absolute bottom-4 left-0 right-0 z-20 flex justify-center items-center gap-2"></div>

            {/* تخصيص الـ Pagination بحيث يكون الزر النشط عريضاً */}
            <style jsx global>{`
                .custom-slider-container .swiper-pagination-custom .swiper-pagination-bullet {
                    background: rgba(255, 255, 255, 0.5) !important;
                    width: 10px !important;
                    height: 10px !important;
                    opacity: 1 !important;
                    border-radius: 50% !important;
                    transition: all 0.3s ease !important;
                    cursor: pointer;
                }
                .custom-slider-container .swiper-pagination-custom .swiper-pagination-bullet-active {
                    background: white !important;
                    width: 28px !important;
                    border-radius: 6px !important;
                }
            `}</style>
        </div>
    );
}