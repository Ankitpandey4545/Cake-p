 "use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import { formatPrice, calculatePrice } from "@/app/lib/pricing";
import { Button } from "@/app/components/common/Button";
import { Product, Weight } from "@/app/types";
import { useCartStore } from "@/app/store/cartStore";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCartStore();
  const [selectedWeight, setSelectedWeight] = useState<Weight>(product.weights[0]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Link open hone se rokne ke liye
    const finalPrice = calculatePrice(product.basePrice, selectedWeight);
    
    addItem(
      product,
      selectedWeight,
      product.flavours[0],
      product.cakeTypes[0],
      1,
      finalPrice
    );
    
    toast.success(`${product.name} (${selectedWeight}) added to cart!`);
  };

  return (
    <div className="group bg-cream-50 rounded-[1.5rem] overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col h-full border border-beige-100 relative">
      
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-beige-100">
        <Link href={`/products/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isBestseller && (
            <span className="bg-choco-900 text-cream-50 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              Bestseller
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-4 right-4 p-2 bg-cream-50/80 backdrop-blur-sm rounded-full text-choco-500 hover:text-pink-500 transition-colors z-10">
          <Heart className="w-4 h-4" />
        </button>
        
        {/* Quick Add Overlay with Weight Selection */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-choco-900/90 via-choco-900/40 to-transparent flex flex-col gap-2 pb-6">
          <select 
            value={selectedWeight}
            onChange={(e) => setSelectedWeight(e.target.value as Weight)}
            className="w-full bg-cream-50 text-choco-900 text-sm rounded-lg p-2 border-none outline-none cursor-pointer"
          >
            {product.weights.map((w) => (
              <option key={w} value={w}>{w}</option>
            ))}
          </select>
          <Button 
            variant="secondary" 
            size="sm" 
            className="w-full gap-2"
            onClick={handleAddToCart}
          >
            <ShoppingBag className="w-4 h-4" /> Add to Cart
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
          <span className="text-xs font-bold text-choco-900">{product.rating}</span>
          <span className="text-xs text-choco-500">({product.reviewCount})</span>
        </div>
        
        <Link href={`/products/${product.slug}`} className="hover:text-pink-500 transition-colors">
          <h3 className="font-display text-lg font-semibold text-choco-900 mb-1 line-clamp-1">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-choco-500 mb-4 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-beige-100">
          <div>
            <p className="text-[10px] text-choco-500 uppercase tracking-wide">Price</p>
            <p className="text-lg font-bold text-choco-900">
              {formatPrice(calculatePrice(product.basePrice, selectedWeight))}
            </p>
          </div>
          {/* Mobile Add to cart button (since hover doesn't work on mobile) */}
          <Button 
            size="sm" 
            variant="primary" 
            className="md:hidden text-xs px-4"
            onClick={handleAddToCart}
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}