"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";

import StateCard from "../common/StateCard";
import SectionTitle from "../common/SectionTitle";
import { states } from "@/data/states";

export default function StateCollection() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="bg-[#F6F6F6] py-16">
      <div className="max-w-[95vw] mx-auto px-4">

        {/* Header */}
        <div className="relative mb-12">
          <SectionTitle title="From The Heartland" />

          <div className="absolute right-0 top-1/2 -translate-y-1/2 flex gap-2">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="bg-[#E8A640] hover:bg-[#d4922e] transition-colors p-3 rounded-full text-white"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="bg-[#E8A640] hover:bg-[#d4922e] transition-colors p-3 rounded-full text-white"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* States Slider */}
        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          slidesPerView={2}
          spaceBetween={12}
          breakpoints={{
            480:  { slidesPerView: 3, spaceBetween: 12 },
            768:  { slidesPerView: 4, spaceBetween: 12 },
            1024: { slidesPerView: 6, spaceBetween: 12 },
            1280: { slidesPerView: 8, spaceBetween: 12 },
          }}
        >
          {states.map((state) => (
            <SwiperSlide key={state.id}>
              <StateCard name={state.name} image={state.image} />
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}