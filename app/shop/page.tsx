 "use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Container } from "@/app/components/common/Container";
import { products } from "@/app/data/products";
import { categories } from "@/app/data/categories";
import { ProductCard } from "@/app/components/products/ProductCard";
import { Button } from "@/app/components/common/Button";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ShopPage() {
  const searchParams = useSearchParams();
  
  const initialCategory = searchParams.get("category") || "all";
  const initialOccasion = searchParams.get("occasion") || "all";
  const initialQuery = searchParams.get("q") || ""; // URL se query read ki

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedOccasion, setSelectedOccasion] = useState(initialOccasion);
  const [selectedWeight, setSelectedWeight] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
    setSelectedOccasion(searchParams.get("occasion") || "all");
    setSearchQuery(searchParams.get("q") || ""); // URL change par query update
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = products;

    if (searchQuery) {
      result = result.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.flavours.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedOccasion !== "all") {
      if (selectedOccasion === "bachelor") result = result.filter(p => p.category === 'designer' || p.category === 'chocolate');
      if (selectedOccasion === "corporate") result = result.filter(p => p.category === 'designer' || p.category === 'hampers');
      if (selectedOccasion === "baby-shower") result = result.filter(p => p.category === 'kids' || p.category === 'cupcakes');
      if (selectedOccasion === "valentines") result = result.filter(p => p.category === 'chocolate' || p.category === 'designer');
      if (selectedOccasion === "farewell") result = result.filter(p => p.category === 'hampers' || p.category === 'cookies');
    }

    if (selectedWeight !== "all") {
      result = result.filter((p) => p.weights.includes(selectedWeight as any));
    }

    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.basePrice - b.basePrice);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.basePrice - a.basePrice);
    } else if (sortBy === "popular") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [searchQuery, selectedCategory, selectedOccasion, selectedWeight, sortBy]);

  return (
    <div className="bg-cream-100 py-12 md:py-20 min-h-screen">
      <Container>
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl md:text-5xl text-choco-900 mb-4">
            {selectedOccasion !== "all" ? `${selectedOccasion.charAt(0).toUpperCase() + selectedOccasion.slice(1).replace("-", " ")} Cakes` : "Shop All Cakes"}
          </h1>
          <p className="text-choco-600 max-w-2xl mx-auto">
            Explore our collection of handcrafted cakes. Baked fresh daily with premium ingredients.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-4 mb-8">
          <div className="relative w-full lg:w-1/3">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-choco-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search cakes or flavours..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50 text-choco-900"
            />
          </div>

          <div className="flex w-full lg:w-auto items-center gap-4">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full md:w-auto p-3 rounded-full border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50 text-choco-900 font-medium cursor-pointer"
            >
              <option value="popular">Sort by: Popularity</option>
              <option value="price-low">Sort by: Price (Low to High)</option>
              <option value="price-high">Sort by: Price (High to Low)</option>
            </select>
            
            <Button 
              onClick={() => setIsMobileFilterOpen(true)} 
              className="lg:hidden w-full md:w-auto gap-2"
              variant="outline"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </Button>
          </div>
        </div>

        <div className="flex gap-8 items-start">
          <div className="hidden lg:block w-1/4 bg-cream-50 p-6 rounded-3xl border border-beige-100 shadow-soft sticky top-24">
            <FilterContent 
              selectedCategory={selectedCategory} 
              setSelectedCategory={setSelectedCategory}
              selectedWeight={selectedWeight}
              setSelectedWeight={setSelectedWeight}
            />
          </div>

          <div className="w-full lg:w-3/4">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-cream-50 rounded-3xl border border-beige-100">
                <h3 className="text-xl font-semibold text-choco-900 mb-2">No cakes found</h3>
                <p className="text-choco-500 mb-6">Try adjusting your search or filters.</p>
                <Button onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  setSelectedOccasion("all");
                  setSelectedWeight("all");
                }}>Clear Filters</Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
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
                <h2 className="font-display text-xl font-semibold text-choco-900">Filters</h2>
                <button onClick={() => setIsMobileFilterOpen(false)} className="p-2 text-choco-500 hover:text-choco-900">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <FilterContent 
                  selectedCategory={selectedCategory} 
                  setSelectedCategory={setSelectedCategory}
                  selectedWeight={selectedWeight}
                  setSelectedWeight={setSelectedWeight}
                />
              </div>
              <div className="p-6 border-t border-beige-200">
                <Button onClick={() => setIsMobileFilterOpen(false)} className="w-full">Apply Filters</Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterContent({ 
  selectedCategory, setSelectedCategory, 
  selectedWeight, setSelectedWeight 
}: { 
  selectedCategory: string, setSelectedCategory: (val: any) => void,
  selectedWeight: string, setSelectedWeight: (val: any) => void
}) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-lg text-choco-900 mb-4 border-b border-beige-200 pb-2">Categories</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="radio" name="category" checked={selectedCategory === "all"} onChange={() => setSelectedCategory("all")} className="w-4 h-4 accent-pink-500" />
            <span className="text-choco-700 text-sm">All Categories</span>
          </label>
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="category" checked={selectedCategory === cat.id} onChange={() => setSelectedCategory(cat.id)} className="w-4 h-4 accent-pink-500" />
              <span className="text-choco-700 text-sm">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg text-choco-900 mb-4 border-b border-beige-200 pb-2">Weight</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="radio" name="weight" checked={selectedWeight === "all"} onChange={() => setSelectedWeight("all")} className="w-4 h-4 accent-pink-500" />
            <span className="text-choco-700 text-sm">All Weights</span>
          </label>
          {["500g", "1kg", "1.5kg", "2kg"].map((w) => (
            <label key={w} className="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="weight" checked={selectedWeight === w} onChange={() => setSelectedWeight(w)} className="w-4 h-4 accent-pink-500" />
              <span className="text-choco-700 text-sm">{w}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}