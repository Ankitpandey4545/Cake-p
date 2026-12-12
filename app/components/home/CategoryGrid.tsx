"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { categories } from "@/app/data/categories";
import { SectionHeading } from "@/app/components/common/SectionHeading";
import { Container } from "@/app/components/common/Container";

export function CategoryGrid() {
  return (
    <section className="py-16 md:py-24 bg-cream-50">
      <Container>
        <SectionHeading 
          title="Shop by Categories" 
          subtitle="Find the perfect bake for every occasion. From classic flavors to custom designs."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link 
                href={`/shop?category=${category.id}`}
                className="group block relative overflow-hidden rounded-[1.5rem] aspect-[4/5]"
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-choco-900/80 via-choco-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Text */}
                <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-xl md:text-2xl text-cream-50 font-semibold mb-1">
                    {category.name}
                  </h3>
                  <p className="text-cream-200 text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}