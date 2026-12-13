// app/components/layout/Footer.tsx
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react"; // Sirf ye icons bache hain lucide me

export function Footer() {
  return (
    <footer className="bg-[#5e4a42] text-white pt-16 pb-8 font-sans mt-auto">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* 1. Logo & About */}
          <div className="space-y-4">
            <Link href="/" className="inline-block bg-white p-2 rounded-lg">
              {/* Yahan logo15.png add kiya hai */}
              <Image 
                src="/logo15.png" 
                alt="Cake Palace Logo" 
                width={140} 
                height={50} 
                className="object-contain h-10 w-auto"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed pt-2">
              Crafting unforgettable memories with handcrafted, premium cakes. 
              Freshly baked daily and delivered with love across Gurugram.
            </p>
            
            {/* Social Icons (Custom SVG) */}
            <div className="flex gap-4 pt-2">
              <a href="https://www.instagram.com/cakepalace098/" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-2 rounded-full hover:bg-pink-500 transition-colors" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-pink-500 transition-colors" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-pink-500 transition-colors" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-pink-300 transition-colors">Home</Link></li>
              <li><Link href="/shop" className="hover:text-pink-300 transition-colors">Shop Cakes</Link></li>
              <li><Link href="/custom-cake" className="hover:text-pink-300 transition-colors">Custom Cakes</Link></li>
              <li><Link href="/gallery" className="hover:text-pink-300 transition-colors">Cake Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-pink-300 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* 3. Categories */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-white">Categories</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="#" className="hover:text-pink-300 transition-colors">Birthday Cakes</Link></li>
              <li><Link href="#" className="hover:text-pink-300 transition-colors">Wedding Cakes</Link></li>
              <li><Link href="#" className="hover:text-pink-300 transition-colors">Anniversary Cakes</Link></li>
              <li><Link href="#" className="hover:text-pink-300 transition-colors">Designer Cakes</Link></li>
              <li><Link href="#" className="hover:text-pink-300 transition-colors">Desserts & Hampers</Link></li>
            </ul>
          </div>

          {/* 4. Contact Info (Gurugram) */}
          <div>
            <h3 className="text-lg font-serif font-bold mb-6 text-white">Get in Touch</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-pink-400 shrink-0 mt-0.5" />
                <span>123 Cake Street, Sector 29,<br />Gurugram, Haryana 122001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-pink-400 shrink-0" />
                <span>+91 85888 95544</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-pink-400 shrink-0" />
                <span>palacecake8@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Cake Palace. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}