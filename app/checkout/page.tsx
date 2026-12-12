"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "@/app/components/common/Container";
import { Button } from "@/app/components/common/Button";
import { useCartStore } from "@/app/store/cartStore";
import { formatPrice } from "@/app/lib/pricing";
import { DELIVERY_CHARGES, FREE_DELIVERY_THRESHOLD } from "@/app/lib/constants";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const [isOrdered, setIsOrdered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
    date: "",
    time: "",
    notes: "",
    payment: "cod", // Cash on Delivery default
  });

  // Calculations
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_CHARGES : 0;
  const grandTotal = subtotal + deliveryCharge;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return toast.error("Your cart is empty.");
    
    setIsLoading(true);
    
    // Fake delay to show loading
    setTimeout(() => {
      setIsLoading(false);
      setIsOrdered(true);
      clearCart(); // Cart ko khaali karo
      toast.success("Order placed successfully!");
    }, 1500);
  };

  // Agar order ho gaya hai, toh Success Screen dikhao
  if (isOrdered) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-cream-100 py-20">
        <Container className="max-w-md text-center bg-cream-50 p-10 rounded-3xl shadow-soft border border-beige-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="font-display text-3xl text-choco-900 mb-4">Order Confirmed!</h1>
          <p className="text-choco-600 mb-8">
            Thank you for your order, <span className="font-bold text-choco-900">{formData.name}</span>. Your delicious cake is being prepared and will be delivered soon.
          </p>
          <Button onClick={() => router.push("/")} className="w-full">Back to Home</Button>
        </Container>
      </div>
    );
  }

  // Agar cart khaali hai
  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream-100">
        <h1 className="font-display text-3xl text-choco-900 mb-4">Your Cart is Empty</h1>
        <p className="text-choco-600 mb-8">Add some delicious cakes to your cart first.</p>
        <Button onClick={() => router.push("/shop")}>Go to Shop</Button>
      </div>
    );
  }

  return (
    <div className="bg-cream-100 py-12 md:py-20">
      <Container>
        <h1 className="font-display text-4xl text-choco-900 mb-10 text-center">Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Side: Checkout Form */}
          <div className="w-full lg:w-3/5 bg-cream-50 p-6 md:p-10 rounded-3xl shadow-soft border border-beige-100">
            <form onSubmit={handlePlaceOrder} className="space-y-8">
              
              {/* Delivery Details */}
              <div>
                <h2 className="text-xl font-semibold text-choco-900 mb-4">1. Delivery Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-choco-600 mb-1">Full Name *</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" />
                  </div>
                  <div>
                    <label className="block text-sm text-choco-600 mb-1">Phone Number *</label>
                    <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-choco-600 mb-1">Email Address *</label>
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-choco-600 mb-1">Full Address *</label>
                    <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" />
                  </div>
                  <div>
                    <label className="block text-sm text-choco-600 mb-1">Pincode *</label>
                    <input required type="text" name="pincode" value={formData.pincode} onChange={handleChange} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" />
                  </div>
                </div>
              </div>

              {/* Delivery Slot */}
              <div>
                <h2 className="text-xl font-semibold text-choco-900 mb-4">2. Delivery Schedule</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-choco-600 mb-1">Delivery Date *</label>
                    <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" />
                  </div>
                  <div>
                    <label className="block text-sm text-choco-600 mb-1">Time Slot *</label>
                    <select required name="time" value={formData.time} onChange={handleChange} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50">
                      <option value="">Select Time Slot</option>
                      <option value="10am-1pm">10:00 AM - 1:00 PM</option>
                      <option value="1pm-4pm">1:00 PM - 4:00 PM</option>
                      <option value="4pm-7pm">4:00 PM - 7:00 PM</option>
                      <option value="7pm-10pm">7:00 PM - 10:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <h2 className="text-xl font-semibold text-choco-900 mb-4">3. Payment Method</h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-4 border border-beige-200 rounded-xl cursor-pointer hover:bg-beige-50 transition-colors">
                    <input type="radio" name="payment" value="cod" checked={formData.payment === "cod"} onChange={handleChange} className="w-4 h-4 accent-pink-500" />
                    <span className="text-choco-900 font-medium">Cash on Delivery</span>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-beige-200 rounded-xl cursor-pointer hover:bg-beige-50 transition-colors opacity-50">
                    <input type="radio" name="payment" value="online" disabled className="w-4 h-4 accent-pink-500" />
                    <span className="text-choco-900 font-medium">Online Payment (Coming Soon)</span>
                  </label>
                </div>
              </div>

              {/* Order Notes */}
              <div>
                <label className="block text-sm text-choco-600 mb-1">Order Notes (Optional)</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} rows={3} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" placeholder="Any special instructions for the delivery..."></textarea>
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? "Processing..." : `Place Order • ${formatPrice(grandTotal)}`}
              </Button>
            </form>
          </div>

          {/* Right Side: Order Summary */}
          <div className="w-full lg:w-2/5">
            <div className="bg-cream-50 p-6 md:p-8 rounded-3xl shadow-soft border border-beige-100 sticky top-24">
              <h2 className="font-display text-2xl text-choco-900 mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                {items.map((item) => (
                  <div key={item.key} className="flex gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-choco-900 line-clamp-1">{item.name}</h4>
                      <p className="text-xs text-choco-500">{item.weight} • Qty: {item.quantity}</p>
                      <p className="text-sm font-bold text-choco-900 mt-1">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-beige-200 text-sm">
                <div className="flex justify-between text-choco-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-choco-600">
                  <span>Delivery</span>
                  <span>{deliveryCharge === 0 ? <span className="text-green-600">Free</span> : formatPrice(deliveryCharge)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg text-choco-900 pt-3 border-t border-beige-200 mt-3">
                  <span>Total</span>
                  <span>{formatPrice(grandTotal)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </div>
  );
}