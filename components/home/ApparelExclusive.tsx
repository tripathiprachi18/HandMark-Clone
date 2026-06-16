"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ProductCard from "../common/ProductCard";
import { apparelExclusive } from "@/data/apparelExclusive";

export default function ApparelExclusive() {
  return (
    <section className="bg-[#F6F2EA] py-16">
      <div className="max-w-[95vw] mx-auto">

        {/* Heading */}
        <div className="relative mb-12">
          <h2 className="text-center text-5xl font-semibold text-[#E7A33A]">
            Apparel Exclusive
          </h2>

          <div className="flex justify-center items-center gap-4 mt-4">
            <div className="h-[2px] w-48 bg-[#D7B274]" />
            <span className="text-[#D7B274]">✦</span>
            <div className="h-[2px] w-48 bg-[#D7B274]" />
          </div>

          <div className="absolute right-0 top-0 flex gap-2">
            <button className="bg-[#E7A33A] text-white p-3 rounded-full">
              <ChevronLeft size={18} />
            </button>

            <button className="bg-[#E7A33A] text-white p-3 rounded-full">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-12 gap-6">

          {/* Featured Banner */}
          <div className="lg:col-span-4">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="/banners/apparel-banner.jpg"
                alt="Apparel Exclusive"
                fill
                className="object-cover"
              />

              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-3xl font-semibold">
                  Handcrafted Fashion
                </h3>

                <p className="mt-2">
                  Traditional apparel from artisans
                </p>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-8 grid md:grid-cols-2 xl:grid-cols-4 gap-5">
            {apparelExclusive.map((product) => (
              <ProductCard
                key={product.id}
                image={product.image}
                name={product.name}
                price={product.price}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}