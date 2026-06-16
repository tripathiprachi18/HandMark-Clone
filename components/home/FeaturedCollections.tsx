"use client";

import Image from "next/image";
import { featuredCategories } from "@/data/featuredCategories";

export default function FeaturedCollection() {
  return (
    <section className="bg-[#F2EEE5] py-10">
      <div className="max-w-[95vw] mx-auto">

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5">

          {featuredCategories.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl overflow-hidden bg-white shadow-sm"
            >
              <div className="relative h-[220px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="bg-[#EBA53A] text-white text-center py-3 text-lg font-medium">
                {item.title}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}