"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export function WhatsAppButton() {
  const phoneNumber = "918588895544"; // India ka code 91 lagaya hai
  const message = `Hello Cake Palace! 👋\n\nI would like to place / inquire about an order.\n\n🧾 Order ID: ____\n👤 Name: ____\n📞 Phone: ____\n📍 Delivery Address / Location: ____\n🍰 Cake / Product: ____\n⚖️ Weight / Size: ____\n🎨 Flavor / Cake Type: ____\n🔢 Quantity: ____\n📅 Delivery Date: ____\n🕒 Delivery Time: ____\n✍️ Message on Cake: ____\n📝 Special Request: ____`;
  
  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      
      {/* Tooltip */}
      <span className="absolute right-full mr-4 bg-choco-900 text-cream-50 text-sm py-2 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us
      </span>
    </motion.button>
  );
}