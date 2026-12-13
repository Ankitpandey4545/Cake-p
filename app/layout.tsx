// app/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

import { AnnouncementBar } from "./components/layout/AnnouncementBar";
import { Navbar } from "./components/layout/Navbar"; 
import { SubNavbar } from "./components/layout/SubNavbar";
import { Footer } from "./components/layout/Footer";
 
import { WhatsAppButton } from "./components/common/WhatsAppButton";
import { SpinWheel } from "./components/common/SpinWheel";
import { ChatBot } from "./components/common/ChatBot"; 
import { CustomCursor } from "./components/common/CustomCursor"; 
import { CartProvider } from "./context/CartContext"; // <-- 1. Import kiya
import { CartDrawer } from "./components/cart/CartDrawer";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Cake Palace — Premium Handcrafted Cakes & Bakes",
  description: "Boutique bakery crafting unforgettable cakes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-cream-100 cursor-none md:cursor-auto">
        
        {/* 2. Sab kuch CartProvider ke andar daala */}
        <CartProvider>
          <CustomCursor />
          <AnnouncementBar />
          <Navbar />
          <SubNavbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
    
          <WhatsAppButton />
          <SpinWheel />
          <ChatBot />
          <CartDrawer />
          <Toaster position="top-right" richColors />
        </CartProvider>

      </body>
    </html>
  );
}