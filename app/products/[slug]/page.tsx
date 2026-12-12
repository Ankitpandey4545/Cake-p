 "use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, Heart, ShoppingBag, Minus, Plus, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import { Container } from "@/app/components/common/Container";
import { Button } from "@/app/components/common/Button";
import { products } from "@/app/data/products";
import { formatPrice, calculatePrice } from "@/app/lib/pricing";
import { useCartStore } from "@/app/store/cartStore";
import { Weight, Flavour, CakeType } from "@/app/types";
import { ProductCard } from "@/app/components/products/ProductCard";
import { PincodeChecker } from "@/app/components/products/PincodeChecker";
import { ProductReviews } from "@/app/components/products/ProductReviews"; // <-- Import kiya

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCartStore();

  const product = products.find((p) => p.slug === params.slug);

  const [selectedImage, setSelectedImage] = useState(0);
  const [weight, setWeight] = useState<Weight>(product?.weights[0] || "500g");
  const [flavour, setFlavour] = useState<Flavour>(product?.flavours[0] || "chocolate");
  const [cakeType, setCakeType] = useState<CakeType>(product?.cakeTypes[0] || "eggless");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-2xl font-display text-choco-900 mb-4">Cake Not Found</h1>
        <Button onClick={() => router.push("/shop")}>Back to Shop</Button>
      </div>
    );
  }

  const currentPrice = calculatePrice(product.basePrice, weight);

  const handleAddToCart = () => {
    addItem(product, weight, flavour, cakeType, quantity, currentPrice, message);
    toast.success(`${product.name} added to cart!`);
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="bg-cream-100 py-12 md:py-20">
      <Container>
        <Link href="/shop" className="inline-flex items-center gap-2 text-choco-500 hover:text-choco-900 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Back to Shop</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-cream-50 rounded-[2rem] p-6 md:p-10 border border-beige-100 shadow-soft">
          
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-beige-100 border border-beige-200">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.isBestseller && (
                <span className="absolute top-4 left-4 bg-choco-900 text-cream-50 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  Bestseller
                </span>
              )}
            </div>
            
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === idx ? "border-pink-500" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={img} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info & Form */}
          <div className="flex flex-col">
            <h1 className="font-display text-3xl md:text-4xl text-choco-900 mb-2">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
                <span className="font-bold text-choco-900">{product.rating}</span>
                <span className="text-choco-500 text-sm">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <p className="text-2xl font-bold text-choco-900 mb-6">
              {formatPrice(currentPrice)} <span className="text-sm font-normal text-choco-500">for {weight}</span>
            </p>

            <p className="text-choco-600 mb-8 leading-relaxed">{product.description}</p>

            <div className="space-y-6 mb-8">
              <div>
                <h3 className="text-sm font-semibold text-choco-900 mb-3 uppercase tracking-wide">Select Weight</h3>
                <div className="flex flex-wrap gap-3">
                  {product.weights.map((w) => (
                    <button
                      key={w}
                      onClick={() => setWeight(w)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                        weight === w ? "bg-choco-900 text-cream-50 border-choco-900" : "bg-cream-50 text-choco-700 border-beige-200 hover:border-choco-400"
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-choco-900 mb-3 uppercase tracking-wide">Select Flavour</h3>
                <div className="flex flex-wrap gap-3">
                  {product.flavours.map((f) => (
                    <button
                      key={f}
                      onClick={() => setFlavour(f)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all border ${
                        flavour === f ? "bg-choco-900 text-cream-50 border-choco-900" : "bg-cream-50 text-choco-700 border-beige-200 hover:border-choco-400"
                      }`}
                    >
                      {f.replace("-", " ")}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-choco-900 mb-3 uppercase tracking-wide">Cake Type</h3>
                <div className="flex flex-wrap gap-3">
                  {product.cakeTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setCakeType(t)}
                      className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all border ${
                        cakeType === t ? "bg-choco-900 text-cream-50 border-choco-900" : "bg-cream-50 text-choco-700 border-beige-200 hover:border-choco-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-choco-900 mb-3 uppercase tracking-wide">Message on Cake (Optional)</h3>
                <input
                  type="text"
                  placeholder="e.g. Happy Birthday Anjali!"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={25}
                  className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50 text-choco-900"
                />
              </div>

              <PincodeChecker />

            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-auto pt-6 border-t border-beige-200">
              <div className="flex items-center justify-between w-full sm:w-32 bg-cream-50 border border-beige-200 rounded-full px-4 py-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-choco-500 hover:text-choco-900">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-choco-900">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-choco-500 hover:text-choco-900">
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <Button size="lg" className="w-full flex-1 gap-2" onClick={handleAddToCart}>
                <ShoppingBag className="w-5 h-5" /> Add to Cart - {formatPrice(currentPrice * quantity)}
              </Button>
              
              <button className="p-3 bg-cream-50 border border-beige-200 rounded-full text-choco-500 hover:text-pink-500 hover:border-pink-300 transition-colors">
                <Heart className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>

        {/* Product Reviews (Naya Section) */}
        <ProductReviews productId={product.id} />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20">
            <h2 className="font-display text-3xl text-choco-900 mb-8">You Might Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </Container>
    </div>
  );
}