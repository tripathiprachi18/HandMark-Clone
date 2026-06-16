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
          className="h-full flex items-center"
          onMouseEnter={() => setShowMenu(true)}
          onMouseLeave={() => setShowMenu(false)}
        >
          <button className="flex items-center gap-3 text-white font-semibold">
            <Menu size={24} />
            All Categories
          </button>

          {/* Mega Menu */}
          {showMenu && (
            <div className="absolute left-0 top-full w-full bg-white shadow-xl z-50">
              <div className="max-w-7xl mx-auto flex">
                
                {/* Sidebar */}
                <div className="w-[280px] border-r bg-[#FAFAFA]">
                  {menuItems.map((item) => (
                    <button
                      key={item}
                      className="w-full px-6 py-4 flex justify-between items-center border-b hover:bg-gray-50"
                    >
                      <span>{item}</span>

                      {item !== "Home" && (
                        <ChevronRight size={18} />
                      )}
                    </button>
                  ))}
                </div>

                {/* Right Categories */}
                <div className="flex-1 p-8">
                  <div className="grid grid-cols-5 gap-8">
                    {featuredCategories.map(
                      (category) => (
                        <div
                          key={category.name}
                          className="text-center cursor-pointer"
                        >
                          <div className="relative h-20 w-20 mx-auto overflow-hidden rounded-2xl">
                            <Image
                              src={category.image}
                              alt={category.name}
                              fill
                              className="object-cover"
                            />
                          </div>

                          <p className="mt-3 text-sm font-medium">
                            {category.name}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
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