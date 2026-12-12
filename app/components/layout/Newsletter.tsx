"use client";

import { Container } from "@/app/components/common/Container";
import { Button } from "@/app/components/common/Button";
import { Mail } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email.");
    toast.success("Subscribed successfully! Sweetness is on its way. 🍰");
    setEmail("");
  };

  return (
    <section className="py-20 bg-pink-100">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-cream-50 rounded-full flex items-center justify-center mx-auto mb-6 text-pink-500 shadow-soft">
            <Mail className="w-8 h-8" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-choco-900 mb-4">Get a Little Sweetness in Your Inbox.</h2>
          <p className="text-choco-600 mb-8">Subscribe to receive updates on new flavors, seasonal specials, and exclusive offers.</p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 px-6 rounded-full border border-pink-200 focus:outline-none focus:border-pink-500 text-choco-900 bg-cream-50"
              required
            />
            <Button type="submit" size="lg" className="h-12">Subscribe</Button>
          </form>
        </div>
      </Container>
    </section>
  );
}