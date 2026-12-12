 import Link from "next/link";
import Image from "next/image";
import { Container } from "@/app/components/common/Container";
import { Camera, Globe, Send, MapPin, Phone, Mail } from "lucide-react";

export function Footer() { // <-- Yahan 'export function' hai, 'default' nahi
  return (
    <footer className="bg-choco-900 text-cream-100 pt-20 pb-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="block mb-6 relative w-56 h-20">
              <Image 
                src="/logo15.png" 
                alt="Cake Palace Logo" 
                fill 
                className="object-contain object-left brightness-0 invert opacity-90"
              />
            </Link>
            <p className="text-cream-200 text-sm leading-relaxed mb-6">
              Handcrafted with love, baked fresh, and made to make every celebration unforgettable. Experience the taste of premium.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition-colors">
                <Camera className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-500 transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-xl mb-6 text-cream-50">Quick Links</h3>
            <ul className="space-y-3 text-sm text-cream-200">
              <li><Link href="/shop" className="hover:text-pink-300 transition-colors">Shop Cakes</Link></li>
              <li><Link href="/custom-cake" className="hover:text-pink-300 transition-colors">Custom Cakes</Link></li>
              <li><Link href="/about" className="hover:text-pink-300 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-pink-300 transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="hover:text-pink-300 transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-display text-xl mb-6 text-cream-50">Information</h3>
            <ul className="space-y-3 text-sm text-cream-200">
              <li><Link href="/shipping" className="hover:text-pink-300 transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="/privacy" className="hover:text-pink-300 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-pink-300 transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-xl mb-6 text-cream-50">Get in Touch</h3>
            <ul className="space-y-4 text-sm text-cream-200">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-400 shrink-0" />
                <span>123 Baker Street, Bandra West, Mumbai 400050</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-pink-400 shrink-0" />
                <span>+91 85888 95544</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-pink-400 shrink-0" />
                <span>hello@cakepalace.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream-200">
          <p>© {new Date().getFullYear()} Cake Palace. All rights reserved.</p>
          <p>Designed with ❤️ for cake lovers.</p>
        </div>
      </Container>
    </footer>
  );
}