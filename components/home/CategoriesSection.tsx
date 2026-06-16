"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import CategoryCard from "../common/CategoryCard";
import { categories } from "@/data/categories";

export default function CategoriesSection() {
  return (
    <section className="bg-[#F4F4F4] py-8">
      <div className="max-w-[90vw] mx-auto px-4">
        <Swiper
          modules={[Autoplay]}
          loop={true}
          speed={3000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          spaceBetween={20}
          slidesPerView={11}
          breakpoints={{
            320: {
              slidesPerView: 3,
            },
            640: {
              slidesPerView: 5,
            },
            768: {
              slidesPerView: 7,
            },
            1024: {
              slidesPerView: 9,
            },
            1280: {
              slidesPerView: 11,
            },
          }}
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <CategoryCard
                name={category.label}
                image={category.image}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}