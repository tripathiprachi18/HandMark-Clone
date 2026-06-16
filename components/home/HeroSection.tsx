"use client";

import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { heroBanners } from "@/data/banners";

export default function HeroSection() {
  return (
    <section className="bg-[#f4f4f4] pb-10">
      <div className="max-w-[90vw] mx-auto px-1">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          autoplay={{
            delay: 4000,
          }}
          loop
          className="rounded-[30px] overflow-hidden"
        >
          {heroBanners.map((banner) => (
            <SwiperSlide key={banner.id}>
              <div className="relative h-[550px]">
                <Image
                  src={banner.image}
                  alt="banner"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}