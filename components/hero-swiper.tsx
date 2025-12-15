"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

const heroSlides = [
  {
    image:
      "https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=1920",
    titleKey: "hero.slide1.title",
    subtitleKey: "hero.slide1.subtitle",
    ctaKey: "hero.slide1.cta",
    link: "/products",
    gradient: "from-blue-600/80 via-purple-600/80 to-pink-600/80",
  },
  {
    image:
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1920",
    titleKey: "hero.slide2.title",
    subtitleKey: "hero.slide2.subtitle",
    ctaKey: "hero.slide2.cta",
    link: "/categories",
    gradient: "from-emerald-600/80 via-teal-600/80 to-cyan-600/80",
  },
  {
    image:
      "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1920",
    titleKey: "hero.slide3.title",
    subtitleKey: "hero.slide3.subtitle",
    ctaKey: "hero.slide3.cta",
    link: "/category/bedrooms",
    gradient: "from-orange-600/80 via-red-600/80 to-rose-600/80",
  },
];

export function HeroSwiper() {
  const locale = useLocale();
  const t = useTranslations();

  return (
    <div className="relative h-[500px] md:h-[600px] lg:h-[700px] -mt-20 pt-20">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation
        loop={true}
        className="h-full hero-swiper"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              {/* Background Image */}
              <Image
                src={slide.image}
                alt={t(slide.titleKey)}
                fill
                className="object-cover"
                priority={index === 0}
              />

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`}
              />

              {/* Animated Shapes */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-4xl mx-auto text-center text-white space-y-8 animate-fade-in">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Sparkles className="w-6 h-6 animate-pulse" />
                      <span className="text-sm font-semibold uppercase tracking-wider">
                        Premium Collection
                      </span>
                      <Sparkles className="w-6 h-6 animate-pulse" />
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                      {t(slide.titleKey)}
                    </h1>

                    <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
                      {t(slide.subtitleKey)}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
                      <Link href={`/${locale}${slide.link}`}>
                        <Button
                          size="lg"
                          className="bg-white text-primary hover:bg-white/90 text-base px-8 py-6 shadow-2xl"
                        >
                          {t(slide.ctaKey)}
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                      </Link>
                      <Link href={`/${locale}/categories`}>
                        <Button
                          size="lg"
                          variant="outline"
                          className="border-2 border-white text-white hover:bg-white/20 text-base px-8 py-6"
                        >
                          Browse Categories
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <style jsx global>{`
        .hero-swiper .swiper-button-next,
        .hero-swiper .swiper-button-prev {
          color: white;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          width: 50px;
          height: 50px;
          border-radius: 50%;
        }

        .hero-swiper .swiper-button-next:after,
        .hero-swiper .swiper-button-prev:after {
          font-size: 20px;
        }

        .hero-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 0.5;
          width: 12px;
          height: 12px;
        }

        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          width: 30px;
          border-radius: 6px;
        }

        @media (max-width: 768px) {
          .hero-swiper .swiper-button-next,
          .hero-swiper .swiper-button-prev {
            width: 40px;
            height: 40px;
          }

          .hero-swiper .swiper-button-next:after,
          .hero-swiper .swiper-button-prev:after {
            font-size: 16px;
          }
        }
      `}</style>
    </div>
  );
}
