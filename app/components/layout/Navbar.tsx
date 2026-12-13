 // app/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image"; // <-- Image import kiya
import { Phone, Search, User, Heart, ShoppingBag } from "lucide-react";

export function Navbar() {
  const links = [
    { name: "Home", href: "/", active: true },
    { name: "Shop Cakes", href: "/shop" },
    { name: "Custom Cakes", href: "/custom" },
    { name: "Cake Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="bg-[#fdfaf5] border-b border-gray-200 py-4 px-4 w-full">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Logo Image + Text */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          {/* Yahan logo15.png add kiya hai */}
          <Image 
            src="/logo15.png" 
            alt="Cake Palace Logo" 
            width={120} 
            height={40} 
            className="object-contain h-10 w-auto"
            priority // Taaki logo turant load ho
          />
          <span className="text-2xl font-bold text-gray-900 font-serif tracking-tight hidden sm:block">
            Cake Palace
          </span>
        </Link>

        {/* Center: Navigation Links */}
        <div className="flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-all px-4 py-1.5 rounded-full ${
                link.active
                  ? "border-2 border-pink-300 text-pink-600 bg-pink-50/50"
                  : "text-gray-700 hover:text-pink-600 border-2 border-transparent"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right: Phone & Icons */}
        <div className="flex items-center gap-5 shrink-0">
          
          {/* Phone Button */}
          <a
            href="tel:+918588895544"
            className="flex items-center gap-2 border border-pink-300 text-pink-600 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-pink-50 transition-colors"
          >
            <Phone size={16} />
            <span>85888 95544</span>
          </a>

          {/* Action Icons */}
          <div className="flex items-center gap-4 text-gray-700">
            <button className="hover:text-pink-600 transition-colors">
              <Search size={22} strokeWidth={1.5} />
            </button>
            <button className="hover:text-pink-600 transition-colors">
              <User size={22} strokeWidth={1.5} />
            </button>
            <button className="hover:text-pink-600 transition-colors">
              <Heart size={22} strokeWidth={1.5} />
            </button>
            
            {/* Cart Icon with Badge */}
            <button className="relative hover:text-pink-600 transition-colors">
              <ShoppingBag size={22} strokeWidth={1.5} />
              <span className="absolute -top-1.5 -right-1.5 bg-pink-400 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                1
              </span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}