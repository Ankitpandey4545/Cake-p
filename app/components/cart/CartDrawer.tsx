"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Plus, Minus, Trash2, MessageCircle } from "lucide-react"; // MessageCircle import kiya
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/app/store/cartStore";
import { Button } from "@/app/components/common/Button";
import { formatPrice } from "@/app/lib/pricing";
import { DELIVERY_CHARGES, FREE_DELIVERY_THRESHOLD } from "@/app/lib/constants";

export function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeItem } = useCartStore();

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_CHARGES : 0;
  const grandTotal = subtotal + deliveryCharge;

  // WhatsApp Order Function
  const handleWhatsAppOrder = () => {
    let text = "Hi Cake Palace! I want to place this order:\n\n";
    items.forEach((item) => {
      text += `🎂 ${item.quantity}x ${item.name} (${item.weight}) - ₹${item.price * item.quantity}\n`;
      if (item.message) text += `   _Message: ${item.message}_\n`;
    });
    text += `\n*Subtotal:* ₹${subtotal}\n`;
    if (deliveryCharge > 0) text += `*Delivery:* ₹${deliveryCharge}\n`;
    text += `*Total:* ₹${grandTotal}\n\nPlease confirm availability and delivery details.`;
    
    window.open(`https://wa.me/918588895544?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-choco-900/40 backdrop-blur-sm z-50"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[400px] bg-cream-50 z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-beige-200">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-choco-900" />
                <h2 className="font-display text-xl font-semibold text-choco-900">Your Cart</h2>
                <span className="bg-pink-100 text-pink-500 text-xs font-bold px-2 py-1 rounded-full">
                  {items.length}
                </span>
              </div>
              <button onClick={closeCart} className="p-2 text-choco-500 hover:text-choco-900 transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="w-20 h-20 bg-beige-100 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-choco-300" />
                  </div>
                  <p className="text-choco-500">Your cart is empty.</p>
                  <Button onClick={closeCart} variant="outline">Continue Shopping</Button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.key} className="flex gap-4 bg-cream-100 p-3 rounded-2xl border border-beige-100">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-choco-900 text-sm line-clamp-1">{item.name}</h3>
                        <p className="text-xs text-choco-500 mt-1">{item.weight} • {item.flavour} • {item.cakeType}</p>
                        {item.message && <p className="text-xs text-choco-500 italic mt-1">Msg: "{item.message}"</p>}
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-cream-50 border border-beige-200 rounded-full px-2 py-1">
                          <button onClick={() => updateQuantity(item.key, item.quantity - 1)} className="text-choco-500 hover:text-choco-900"><Minus className="w-3 h-3" /></button>
                          <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.key, item.quantity + 1)} className="text-choco-500 hover:text-choco-900"><Plus className="w-3 h-3" /></button>
                        </div>
                        <p className="font-bold text-choco-900 text-sm">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.key)} className="text-choco-400 hover:text-red-500 self-start mt-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Summary */}
            {items.length > 0 && (
              <div className="p-6 border-t border-beige-200 bg-cream-50">
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between text-choco-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-choco-600">
                    <span>Delivery Charge</span>
                    <span>{deliveryCharge === 0 ? <span className="text-green-600">Free</span> : formatPrice(deliveryCharge)}</span>
                  </div>
                  {deliveryCharge > 0 && (
                    <p className="text-xs text-pink-500 text-right">Add {formatPrice(FREE_DELIVERY_THRESHOLD - subtotal)} more for free delivery!</p>
                  )}
                  <div className="flex justify-between font-bold text-lg text-choco-900 pt-3 border-t border-beige-200">
                    <span>Total</span>
                    <span>{formatPrice(grandTotal)}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {/* WhatsApp Order Button */}
                  <Button 
                    onClick={handleWhatsAppOrder}
                    className="w-full bg-[#25D366] hover:bg-[#1EBE5A] text-white gap-2"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5" /> Order on WhatsApp
                  </Button>

                  {/* Website Checkout Button */}
                  <Link href="/checkout" onClick={closeCart}>
                    <Button className="w-full" variant="primary" size="lg">
                      Proceed to Website Checkout
                    </Button>
                  </Link>
                </div>

                <button onClick={closeCart} className="w-full text-center text-sm text-choco-500 mt-4 hover:text-choco-900 transition-colors font-medium">
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}