 "use client";

import Link from "next/link";
import { Search, User, Heart, ShoppingBag, Menu, Phone } from "lucide-react"; // Phone icon import kiya
import { Container } from "@/app/components/common/Container";
import { useState, useEffect } from "react";
import { cn } from "@/app/lib/utils";
import { MobileMenu } from "./MobileMenu";
import { useCartStore } from "@/app/store/cartStore";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop Cakes", href: "/shop" },
  { name: "Custom Cakes", href: "/custom-cake" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openCart, items } = useCartStore();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300 border-b border-transparent",
          isScrolled ? "bg-cream-50/90 backdrop-blur-md shadow-sm border-beige-200 py-3" : "bg-cream-100 py-5"
        )}
      >
        <Container className="flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 -ml-2 text-choco-900 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link 
            href="/" 
            className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-choco-900 select-none focus:outline-none bg-transparent hover:bg-transparent"
          >
            Cake Palace
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-choco-700 hover:text-pink-500 transition-colors focus:outline-none"
              >
                {link.name}
              </Link>
            ))}

            {/* Call Now Button (Contact ke bagal mein) */}
            <a 
              href="tel:+918588895544" 
              className="flex items-center gap-2 text-xs xl:text-sm font-bold text-pink-500 bg-pink-100/50 hover:bg-pink-100 px-3 xl:px-4 py-2 rounded-full transition-colors border border-pink-200"
            >
              <Phone className="w-4 h-4" />
              <span>85888 95544</span>
            </a>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4 md:gap-6 text-choco-900">
            <button className="hover:text-pink-500 transition-colors hidden sm:block focus:outline-none">
              <Search className="w-5 h-5" />
            </button>
            <button className="hover:text-pink-500 transition-colors hidden sm:block focus:outline-none">
              <User className="w-5 h-5" />
            </button>
            <button className="hover:text-pink-500 transition-colors hidden sm:block focus:outline-none">
              <Heart className="w-5 h-5" />
            </button>
            
            <button onClick={openCart} className="hover:text-pink-500 transition-colors relative focus:outline-none">
              <ShoppingBag className="w-5 h-5" />
              {items.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-pink-500 text-cream-50 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in">
                  {items.length}
                </span>
              )}
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}