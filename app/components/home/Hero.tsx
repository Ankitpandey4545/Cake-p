"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/app/components/common/Button";
import { Container } from "@/app/components/common/Container";
import { Star, Award, Heart } from "lucide-react";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-130 h-[72svh] sm:min-h-140 sm:h-[78svh] md:min-h-150 md:h-[85vh] w-full items-center justify-center overflow-hidden">
      
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/hero-bg.jpg" // Aapki local image
          alt="Premium Vintage Cakes"
          fill
          className="object-cover object-center"
          priority
        />
        
        {/* Gradient Overlay taaki white text ekdum saaf padha ja sake */}
        <div className="absolute inset-0 bg-choco-900/60 md:bg-choco-900/40 md:bg-linear-to-r md:from-choco-900/90 md:via-choco-900/50 md:to-transparent" />
      </div>

      <Container className="relative z-10 w-full">
        <div className="max-w-2xl text-center md:text-left">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-50/10 backdrop-blur-md border border-cream-50/20 text-cream-50 text-sm font-medium mb-6"
          >
            <Star className="w-4 h-4 fill-gold-400 text-gold-400" />
            <span>Ranked #1 Boutique Bakery</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream-50 leading-[1.08] mb-5 sm:mb-6 drop-shadow-lg"
          >
            Life is Better with a Little <span className="text-pink-300 italic">Cake.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-lg md:text-xl text-cream-100 mb-10 max-w-lg mx-auto md:mx-0 drop-shadow-md"
          >
            Handcrafted with love, baked fresh, and made to make every celebration unforgettable.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <Link href="/shop">
              <Button size="lg" variant="primary" className="w-full sm:w-auto">Explore Our Cakes</Button>
            </Link>
            
            {/* Yahan 'Order Now' button add kiya hai jo /shop pe le jayega */}
            <Link href="/shop">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">Order Now</Button>
            </Link>
          </motion.div>

          {/* Trust Markers */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-8"
          >
            <div className="flex items-center gap-2 text-cream-100">
              <div className="w-8 h-8 rounded-full bg-cream-50/20 flex items-center justify-center backdrop-blur-sm">
                <Award className="w-4 h-4 text-gold-400" />
              </div>
              <span className="text-sm font-medium">100% Natural</span>
            </div>
            <div className="flex items-center gap-2 text-cream-100">
              <div className="w-8 h-8 rounded-full bg-cream-50/20 flex items-center justify-center backdrop-blur-sm">
                <Heart className="w-4 h-4 text-pink-300" />
              </div>
              <span className="text-sm font-medium">Baked with Love</span>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}