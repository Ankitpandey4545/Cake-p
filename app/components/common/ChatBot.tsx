"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/app/components/common/Button";

interface Message {
  id: string;
  text: string;
  sender: "bot" | "user";
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hi there! 👋 I'm Coco, your Cake Palace assistant. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg: Message = { id: Date.now().toString(), text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate bot typing and response
    setTimeout(() => {
      const botResponse = getBotResponse(userMsg.text);
      const botMsg: Message = { id: (Date.now() + 1).toString(), text: botResponse, sender: "bot" };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  // Simple Keyword Matching Logic
  const getBotResponse = (text: string): string => {
    const lowerText = text.toLowerCase();
    
    if (lowerText.includes("custom") || lowerText.includes("design")) {
      return "You can create your dream cake in our 'Custom Cakes' section! You can choose bases, sizes, and toppings. Visit /custom-cake to start building.";
    }
    if (lowerText.includes("eggless") || lowerText.includes("veg")) {
      return "Yes! Almost all our cakes can be made eggless. Just select the 'Eggless' option on the product page before adding to cart.";
    }
    if (lowerText.includes("delivery") || lowerText.includes("deliver")) {
      return "We deliver across the city. Same-day delivery is available for standard cakes if ordered before 2 PM. You can check delivery to your pincode on the product page.";
    }
    if (lowerText.includes("price") || lowerText.includes("cost")) {
      return "Our cakes start from just ₹450 for cupcakes and ₹750 for standard cakes. Prices vary based on weight and flavor.";
    }
    if (lowerText.includes("chocolate") || lowerText.includes("best")) {
      return "Our most popular cake is the 'Classic Chocolate Truffle'. It's rich, moist, and a customer favorite! You can find it in the Shop section.";
    }
    if (lowerText.includes("contact") || lowerText.includes("phone") || lowerText.includes("call")) {
      return "You can reach us at +91 85888 95544 or email palacecake8@gmail.com. Or just use the green WhatsApp button at the bottom!";
    }
    if (lowerText.includes("hi") || lowerText.includes("hello")) {
      return "Hello! 😊 Craving something sweet? Let me know if you need help choosing a cake or have any questions.";
    }
    if (lowerText.includes("thanks") || lowerText.includes("thank")) {
      return "You're very welcome! Have a sweet day! 🍰";
    }

    return "That's a great question! For specific details, you can message us directly on WhatsApp using the green button, or check our FAQ page. Is there anything else I can help with regarding our cakes?";
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-24 right-6 z-50 bg-choco-900 text-cream-50 p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center ${isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"}`}
        aria-label="Open Chat"
      >
        <Bot className="w-7 h-7" />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-6 right-6 z-50 w-[90vw] sm:w-[380px] h-[500px] bg-cream-50 rounded-3xl shadow-2xl border border-beige-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-choco-900 p-4 flex items-center justify-between text-cream-50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">Coco</h3>
                  <p className="text-xs text-cream-200 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-cream-100/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.sender === "user" 
                      ? "bg-choco-900 text-cream-50 rounded-tr-sm" 
                      : "bg-cream-50 border border-beige-200 text-choco-900 rounded-tl-sm"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-cream-50 border border-beige-200 p-3 rounded-2xl rounded-tl-sm flex gap-1">
                    <span className="w-2 h-2 bg-choco-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-choco-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-choco-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 bg-cream-50 border-t border-beige-200 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about cakes, delivery..."
                className="flex-1 bg-cream-100 border border-beige-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-pink-500 text-choco-900"
              />
              <button 
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 bg-pink-500 text-white rounded-full flex items-center justify-center hover:bg-pink-600 disabled:opacity-50 transition-colors"
              >
                <Send className="w-4 h-4 -ml-1" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}