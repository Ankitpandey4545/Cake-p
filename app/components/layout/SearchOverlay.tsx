"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/app/data/products";
import { formatPrice } from "@/app/lib/pricing";

export function SearchOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query) return [];
    return products.filter((p) => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.flavours.some((f) => f.toLowerCase().includes(query.toLowerCase()))
    ).slice(0, 5); // Sirf top 5 results dikhayenge
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-choco-900/40 backdrop-blur-sm z-50"
          />
          
          {/* Search Panel */}
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 w-full bg-cream-50 z-50 shadow-2xl pb-8"
          >
            <div className="container-page pt-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-display text-2xl font-semibold text-choco-900">Search Cakes</h2>
                <button onClick={onClose} className="p-2 bg-beige-100 rounded-full text-choco-500 hover:text-choco-900 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-choco-400 w-6 h-6" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Search by name, flavour, or category..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-14 pr-4 py-4 rounded-2xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-100 text-lg text-choco-900"
                />
              </div>

              {/* Results */}
              {query && (
                <div className="mt-6 bg-cream-100 rounded-2xl p-4 max-h-[60vh] overflow-y-auto">
                  {results.length === 0 ? (
                    <p className="text-center text-choco-500 py-6">No cakes found for "{query}"</p>
                  ) : (
                    <div className="space-y-2">
                      {results.map((product) => (
                        <Link 
                          key={product.id} 
                          href={`/products/${product.slug}`}
                          onClick={onClose}
                          className="flex items-center gap-4 p-3 rounded-xl hover:bg-cream-50 transition-colors group"
                        >
                          <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                            <Image src={product.images[0]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-choco-900 text-sm">{product.name}</h3>
                            <p className="text-xs text-choco-500 capitalize">{product.category} • {product.flavours[0]}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-choco-900">{formatPrice(product.basePrice)}</p>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2">
                        <Link href={`/shop?q=${query}`} onClick={onClose} className="block text-center text-sm font-medium text-pink-500 hover:underline">
                          View all results for "{query}"
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}