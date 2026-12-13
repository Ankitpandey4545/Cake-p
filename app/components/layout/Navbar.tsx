// app/components/layout/Navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Search, User, Heart, ShoppingBag, Menu } from "lucide-react";
import { useCartStore } from "@/app/store/cartStore";
import { useState } from "react";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const items = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.openCart);
  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/", active: true },
    { name: "Shop Cakes", href: "/shop" },
    { name: "Custom Cakes", href: "/custom-cake" },
    { name: "Cake Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
      <div className="relative z-50 w-full border-b border-gray-200 bg-[#fdfaf5] px-3 py-3 sm:px-4 sm:py-4">
        <div className="mx-auto flex max-w-350 items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Image
              src="/logo15.png"
              alt="Cake Palace Logo"
              width={120}
              height={40}
              className="h-9 w-auto object-contain sm:h-10"
              priority
            />
            <span className="hidden font-serif text-xl font-bold tracking-tight text-gray-900 md:block lg:text-2xl">
              Cake Palace
            </span>
          </Link>

          <nav className="hidden items-center gap-2 xl:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`rounded-full border-2 px-3 py-1.5 text-sm font-medium transition-all 2xl:px-4 ${link.active ? "border-pink-300 bg-pink-50/50 text-pink-600" : "border-transparent text-gray-700 hover:border-pink-200 hover:text-pink-600"}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 text-gray-700 sm:gap-3">
            <a
              href="tel:+918588895544"
              className="hidden items-center gap-2 rounded-full border border-pink-300 px-3 py-1.5 text-sm font-semibold text-pink-600 transition-colors hover:bg-pink-50 md:flex lg:px-4"
            >
              <Phone size={16} /> <span className="hidden lg:inline">85888 95544</span>
            </a>

            <button className="hidden p-1.5 hover:text-pink-600 sm:block" aria-label="Search">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className="hidden p-1.5 hover:text-pink-600 md:block" aria-label="Account">
              <User size={20} strokeWidth={1.5} />
            </button>
            <button className="hidden p-1.5 hover:text-pink-600 sm:block" aria-label="Wishlist">
              <Heart size={20} strokeWidth={1.5} />
            </button>

            <button
              onClick={openCart}
              className="relative z-50 p-1.5 hover:text-pink-600"
              aria-label="Open shopping cart"
            >
              <ShoppingBag size={21} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-pink-400 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-1.5 text-gray-700 hover:text-pink-600 xl:hidden"
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}