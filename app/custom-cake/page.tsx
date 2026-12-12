"use client";

import { useState } from "react";
import { Container } from "@/app/components/common/Container";
import { Button } from "@/app/components/common/Button";
import { SectionHeading } from "@/app/components/common/SectionHeading";
import { MessageCircle, Check } from "lucide-react";
import { toast } from "sonner";
import { formatPrice } from "@/app/lib/pricing";
import Image from "next/image";

// --- Data for Customizer ---
const bases = [
  { id: "chocolate", name: "Belgian Chocolate", price: 0 },
  { id: "vanilla", name: "Madagascar Vanilla", price: 0 },
  { id: "red-velvet", name: "Red Velvet", price: 50 },
];

const sizes = [
  { id: "500g", name: "500g (Serves 2-4)", multiplier: 1 },
  { id: "1kg", name: "1kg (Serves 6-8)", multiplier: 1.8 },
  { id: "1.5kg", name: "1.5kg (Serves 10-12)", multiplier: 2.5 },
  { id: "2kg", name: "2kg (Serves 15+)", multiplier: 3.2 },
];

const toppings = [
  { id: "sprinkles", name: "Rainbow Sprinkles", price: 50 },
  { id: "gold-leaf", name: "Edible Gold Leaf", price: 250 },
  { id: "fresh-fruits", name: "Fresh Seasonal Fruits", price: 150 },
  { id: "chocolate-drip", name: "Chocolate Drip", price: 100 },
  { id: "floral", name: "Sugar Flowers", price: 200 },
  { id: "candles", name: "Premium Candles", price: 40 },
];

const basePrice = 700; // Base price for 500g simple cake

export default function CustomCakePage() {
  const [selectedBase, setSelectedBase] = useState(bases[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[1]);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  // Toggle Topping
  const handleToppingToggle = (id: string) => {
    setSelectedToppings((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  // Calculate Total Price
  const calculateTotal = () => {
    let total = basePrice * selectedSize.multiplier + selectedBase.price;
    selectedToppings.forEach((toppingId) => {
      const topping = toppings.find((t) => t.id === toppingId);
      if (topping) total += topping.price;
    });
    return Math.round(total);
  };

  const currentTotal = calculateTotal();

  const handleOrderWhatsApp = () => {
    let text = `*Custom Cake Order Request* 🎂\n\n`;
    text += `*Base:* ${selectedBase.name}\n`;
    text += `*Size:* ${selectedSize.name}\n`;
    text += `*Toppings:* ${selectedToppings.length > 0 ? selectedToppings.map(id => toppings.find(t => t.id === id)?.name).join(", ") : "None"}\n`;
    if (message) text += `*Message on Cake:* ${message}\n`;
    text += `\n*Estimated Total:* ${formatPrice(currentTotal)}\n\nPlease confirm this order.`;

    window.open(`https://wa.me/918588895544?text=${encodeURIComponent(text)}`, "_blank");
    toast.success("Opening WhatsApp to place your custom order!");
  };

  return (
    <div className="bg-cream-100 py-16 md:py-24">
      <Container>
        <SectionHeading
          title="Build Your Dream Cake"
          subtitle="Customize every little detail. Watch the price update live as you add your favorite toppings."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          
          {/* Left: Customizer Options */}
          <div className="lg:col-span-2 space-y-10 bg-cream-50 p-6 md:p-10 rounded-[2rem] border border-beige-100 shadow-soft">
            
            {/* Step 1: Base */}
            <div>
              <h3 className="font-display text-2xl text-choco-900 mb-4">1. Choose Your Base</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {bases.map((base) => (
                  <button
                    key={base.id}
                    onClick={() => setSelectedBase(base)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedBase.id === base.id
                        ? "border-pink-500 bg-pink-50"
                        : "border-beige-200 hover:border-pink-300"
                    }`}
                  >
                    <span className="block font-semibold text-choco-900">{base.name}</span>
                    {base.price > 0 && <span className="text-sm text-choco-500">+{formatPrice(base.price)}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Size */}
            <div>
              <h3 className="font-display text-2xl text-choco-900 mb-4">2. Select Size</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {sizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selectedSize.id === size.id
                        ? "border-pink-500 bg-pink-50"
                        : "border-beige-200 hover:border-pink-300"
                    }`}
                  >
                    <span className="block font-semibold text-choco-900">{size.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Toppings */}
            <div>
              <h3 className="font-display text-2xl text-choco-900 mb-4">3. Add Toppings & Extras</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {toppings.map((topping) => (
                  <button
                    key={topping.id}
                    onClick={() => handleToppingToggle(topping.id)}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      selectedToppings.includes(topping.id)
                        ? "border-pink-500 bg-pink-50"
                        : "border-beige-200 hover:border-pink-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                        selectedToppings.includes(topping.id) ? "bg-pink-500 border-pink-500" : "border-beige-300"
                      }`}>
                        {selectedToppings.includes(topping.id) && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className="font-medium text-choco-900 text-sm">{topping.name}</span>
                    </div>
                    <span className="text-sm text-choco-500">+{formatPrice(topping.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Message */}
            <div>
              <h3 className="font-display text-2xl text-choco-900 mb-4">4. Message on Cake (Optional)</h3>
              <input
                type="text"
                placeholder="e.g. Happy Birthday Sarah!"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={25}
                className="w-full p-4 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50 text-choco-900"
              />
            </div>

          </div>

          {/* Right: Live Summary */}
          <div className="lg:col-span-1">
            <div className="bg-choco-900 text-cream-50 p-8 rounded-[2rem] shadow-xl sticky top-24">
              <h3 className="font-display text-2xl mb-6 border-b border-white/10 pb-4">Your Custom Cake</h3>
              
              <div className="space-y-4 text-sm mb-8">
                <div className="flex justify-between">
                  <span className="text-cream-200">Base</span>
                  <span className="font-medium text-right">{selectedBase.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-cream-200">Size</span>
                  <span className="font-medium text-right">{selectedSize.name.split(" ")[0]}</span>
                </div>
                {selectedToppings.length > 0 && (
                  <div>
                    <span className="text-cream-200 block mb-1">Toppings</span>
                    <ul className="text-right text-xs text-pink-300">
                      {selectedToppings.map(id => (
                        <li key={id}>+ {toppings.find(t => t.id === id)?.name}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {message && (
                  <div className="flex justify-between">
                    <span className="text-cream-200">Message</span>
                    <span className="font-medium text-right italic text-xs max-w-[150px] truncate">"{message}"</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-end border-t border-white/10 pt-4 mb-8">
                <span className="text-cream-200">Total Estimate</span>
                <span className="font-display text-3xl font-bold text-pink-300">{formatPrice(currentTotal)}</span>
              </div>

              <Button 
                onClick={handleOrderWhatsApp} 
                className="w-full bg-[#25D366] hover:bg-[#1EBE5A] text-white gap-2 h-14"
              >
                <MessageCircle className="w-5 h-5" /> Order on WhatsApp
              </Button>
              <p className="text-center text-xs text-cream-200 mt-4 opacity-70">
                *Final price may vary based on design complexity.
              </p>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}