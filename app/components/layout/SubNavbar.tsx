 "use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Container } from "@/app/components/common/Container";
import { motion, AnimatePresence } from "framer-motion";

const subNavItems = [
  {
    name: "Cakes",
    items: [
      { name: "All Cakes", href: "/shop" },
      { name: "Eggless Cakes", href: "/shop" },
      { name: "Photo Cakes", href: "/shop?category=designer" },
      { name: "Truffle Cakes", href: "/shop?category=chocolate" },
      { name: "Cupcakes", href: "/shop?category=cupcakes" },
    ],
  },
  {
    name: "Wedding Season",
    items: [
      { name: "Wedding Cakes", href: "/shop?category=wedding" },
      { name: "Fondant Cakes", href: "/shop?category=designer" },
      { name: "Tiered Cakes", href: "/shop?category=wedding" },
    ],
  },
  {
    name: "Designer Cakes",
    items: [
      { name: "Floral Cakes", href: "/shop?category=designer" },
      { name: "Custom Cakes", href: "/custom-cake" },
      { name: "Unicorn Cakes", href: "/shop?category=kids" },
      { name: "Minimalist Cakes", href: "/shop?category=designer" },
      { name: "3D Sculpted Cakes", href: "/shop?category=designer" },
    ],
  },
  {
    name: "Bachelor / Bachelorette",
    items: [
      { name: "Bachelor Party Cakes", href: "/shop?occasion=bachelor" },
      { name: "Bachelorette Cakes", href: "/shop?occasion=bachelor" },
      { name: "Naughty Theme Cakes", href: "/shop?occasion=bachelor" },
      { name: "Farewell Cakes", href: "/shop?occasion=farewell" },
    ],
  },
  {
    name: "Birthday Cakes",
    items: [
      { name: "Kids Cakes", href: "/shop?category=kids" },
      { name: "Chocolate Cakes", href: "/shop?category=chocolate" },
      { name: "Fruit Cakes", href: "/shop?category=birthday" },
    ],
  },
  {
    name: "Anniversary Cakes",
    items: [
      { name: "Red Velvet", href: "/shop?category=birthday" },
      { name: "Heart Shaped", href: "/shop?category=anniversary" },
      { name: "Romantic Cakes", href: "/shop?category=anniversary" },
    ],
  },
  {
    name: "Cakes by Occasions",
    items: [
      { name: "Corporate Events", href: "/shop?occasion=corporate" },
      { name: "Baby Showers", href: "/shop?occasion=baby-shower" },
      { name: "Valentine's Day", href: "/shop?occasion=valentines" },
    ],
  },
  {
    name: "Desserts",
    items: [
      { name: "Brownies", href: "/shop?category=brownies" },
      { name: "Cookies", href: "/shop?category=cookies" },
      { name: "Pastries", href: "/shop?category=pastries" },
      { name: "Cheesecakes", href: "/shop?category=cheesecakes" },
    ],
  },
  {
    name: "Hampers",
    items: [
      { name: "Gift Hampers", href: "/shop?category=hampers" },
      { name: "Luxury Boxes", href: "/shop?category=hampers" },
    ],
  },
];

export function SubNavbar() {
  const [activeItem, setActiveItem] = useState<string | null>(null);

  return (
    <div className="hidden lg:block bg-[#5c4033] text-cream-50 relative z-30 shadow-md">
      <Container>
        <div className="flex items-center justify-between h-12">
          {subNavItems.map((item) => (
            <div
              key={item.name}
              className="relative h-full flex items-center group cursor-pointer"
              onMouseEnter={() => setActiveItem(item.name)}
              onMouseLeave={() => setActiveItem(null)}
            >
              <div className="flex items-center gap-1 text-sm font-medium hover:text-pink-300 transition-colors">
                {item.name}
                <ChevronDown className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {activeItem === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-60 bg-cream-50 rounded-b-xl shadow-xl border border-beige-200 overflow-hidden z-50"
                  >
                    <ul className="py-2">
                      {item.items.map((subItem) => (
                        <li key={subItem.name}>
                          <Link
                            href={subItem.href}
                            className="block px-5 py-2.5 text-sm text-choco-800 hover:bg-pink-50 hover:text-pink-600 transition-colors"
                          >
                            {subItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}