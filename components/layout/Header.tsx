"use client";

import Image from "next/image";
import {
  Heart,
  ShoppingBag,
  Search,
  User,
  ChevronDown,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { categories } from "@/data/categories";
export default function Header() {

const [showCategories, setShowCategories] = useState(false);
const uniqueCategories = [
  ...new Set(categories.map((category) => category.label))
];
  return (
    <header className="bg-[#F8F3EA] border-b">
      <div className="max-w-[95vw] mx-auto py-4">

        {/* TOP ROW */}
        <div className="flex items-center justify-between gap-4">

          {/* LOGO */}
          <div className="shrink-0">
            <Image
              src="/images/logo.svg"
              alt="Handmark"
              width={220}
              height={80}
              priority
              className="w-[120px] sm:w-[150px] md:w-[180px] lg:w-[220px] h-auto"
            />
          </div>

          {/* SEARCH DESKTOP/TABLET */}
<div className="hidden md:flex flex-1 relative">
  <div className="flex items-center overflow-hidden rounded-full border-2 border-[#E8A640] bg-white w-full">
    <input
      type="text"
      placeholder="Search..."
      className="flex-1 px-5 py-4 outline-none text-sm"
    />

    <button
      onClick={() => setShowCategories((prev) => !prev)}
      className="hidden lg:flex items-center gap-2 px-6 text-gray-600 border-l whitespace-nowrap"
    >
      <span>All Categories</span>
      <ChevronDown
        size={18}
        className={`transition-transform ${
          showCategories ? "rotate-180" : ""
        }`}
      />
    </button>

    <button className="bg-[#E8A640] h-[56px] w-[64px] flex items-center justify-center text-white">
      <Search size={22} />
    </button>
  </div>

  {/* DROPDOWN */}
{showCategories && (
  <div className="absolute top-[70px] right-0 w-64 bg-white rounded-xl shadow-lg border z-50 py-3">
    {uniqueCategories.map((name) => (
      <button
        key={name}
        className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
      >
        {name}
      </button>
    ))}
  </div>
)}
</div>
          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 md:gap-5">

            {/* DESKTOP LOGIN */}
            <button className="hidden lg:flex items-center gap-2 bg-[#E8A640] text-white px-5 py-3 rounded-lg font-medium hover:opacity-90 transition">
              <User size={18} />
              <span>Sign In / Register</span>
            </button>

            {/* TABLET LOGIN */}
            <button className="hidden md:flex lg:hidden text-[#E8A640]">
              <User size={28} />
            </button>

            {/* WISHLIST */}
            <button className="text-[#E8A640] hover:scale-110 transition">
              <Heart
                size={28}
                strokeWidth={1.8}
              />
            </button>

            {/* CART */}
            <button className="relative text-[#E8A640] hover:scale-110 transition">
              <ShoppingBag
                size={28}
                strokeWidth={1.8}
              />

              <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-[#E8A640] text-white text-xs flex items-center justify-center">
                0
              </span>
            </button>

            {/* MOBILE MENU ICON */}
            <button className="md:hidden text-[#E8A640]">
              <Menu size={28} />
            </button>
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="mt-4 md:hidden">
          <div className="flex items-center overflow-hidden rounded-full border-2 border-[#E8A640] bg-white">

            <input
              type="text"
              placeholder="Search..."
              className="flex-1 px-4 py-3 outline-none text-sm"
            />

            <button className="bg-[#E8A640] h-[48px] w-[56px] flex items-center justify-center text-white">
              <Search size={20} />
            </button>
          </div>
        </div>

      </div>
    </header>
  );
}