"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Menu,
  ChevronRight,
  BookOpen,
  Store,
} from "lucide-react";

import {
  menuItems,
  featuredCategories,
} from "@/data/navbar";

export default function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className="relative bg-[#EBA53A]">
      <div className="max-w-[95vw] mx-auto px-4 h-14 flex items-center justify-between">
        
        {/* LEFT */}
     <div
  className="relative h-full flex items-center"
  onMouseEnter={() => setShowMenu(true)}
  onMouseLeave={() => setShowMenu(false)}
>
          <button className="flex items-center gap-3 text-white font-semibold">
            <Menu size={24} />
            All Categories
          </button>

          {/* Mega Menu */}
         {showMenu && (
  <div className="absolute top-full left-0 mt-1 w-[280px] bg-white rounded-md shadow-lg border z-50">
    {menuItems.map((item) => (
      <button
        key={item}
        className="
          w-full
          px-4
          py-3
          flex
          justify-between
          items-center
          text-left
          hover:bg-gray-100
          border-b last:border-b-0
        "
      >
        <span>{item}</span>

        {item !== "Home" && (
          <ChevronRight size={16} />
        )}
      </button>
    ))}
  </div>
)}
        </div>

        {/* RIGHT BUTTONS */}
        <div className="flex gap-4">
          <button className="bg-[#3D2A1F] text-white px-5 py-2 rounded flex items-center gap-2">
            <BookOpen size={18} />
            Story Lab
          </button>

          <button className="bg-[#3D2A1F] text-white px-5 py-2 rounded flex items-center gap-2">
            <Store size={18} />
            Become a Seller
          </button>
        </div>
      </div>
    </nav>
  );
}