 "use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Search, ShoppingBag, Phone } from "lucide-react"; // Phone import kiya
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop Cakes", href: "/shop" },
  { name: "Custom Cakes", href: "/custom-cake" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-choco-900/40 backdrop-blur-sm z-50 lg:hidden"
          />
          
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-cream-50 z-50 lg:hidden flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-beige-200">
              <span className="font-display text-2xl font-semibold text-choco-900">Cake Palace</span>
              <button onClick={onClose} className="p-2 text-choco-500 hover:text-choco-900">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-6 px-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  className="font-display text-2xl text-choco-900 hover:text-pink-500 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="p-6 border-t border-beige-200 flex flex-col gap-6">
              
              {/* Mobile Call Now Button */}
              <a 
                href="tel:+918588895544" 
                className="w-full bg-pink-500 text-cream-50 py-4 rounded-xl flex items-center justify-center gap-2 font-bold text-lg hover:bg-pink-600 transition-colors shadow-soft"
              >
                <Phone className="w-5 h-5" /> Call Now: 85888 95544
              </a>

              <div className="flex items-center gap-6 text-choco-500">
                <button className="flex items-center gap-2 text-sm font-medium hover:text-choco-900">
                  <Search className="w-5 h-5" /> Search
                </button>
                <button className="flex items-center gap-2 text-sm font-medium hover:text-choco-900">
                  <ShoppingBag className="w-5 h-5" /> Cart
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}