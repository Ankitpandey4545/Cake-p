 // app/custom/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { Palette, Cake, Calendar, MessageCircle } from "lucide-react";

export default function CustomCakesPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    occasion: "",
    flavor: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Yahan aap apna backend ya WhatsApp API connect kar sakte hain
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: "", phone: "", occasion: "", flavor: "", message: "" });
  };

  const handleWhatsAppClick = () => {
    // WhatsApp direct chat link
    const text = `Hi Cake Palace! I want to order a custom cake.%0A%0AName: ${formData.name || '___'}%0AOccasion: ${formData.occasion || '___'}%0AFlavor: ${formData.flavor || '___'}%0AMessage: ${formData.message || '___'}`;
    window.open(`https://wa.me/918588895544?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] font-sans pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative bg-[#5e4a42] text-white py-20 px-4 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-pink-300 font-semibold tracking-wider uppercase text-sm mb-4 block flex items-center justify-center gap-2">
            <Palette size={18} /> Design Your Dream
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">
            Custom Cakes for Every Occasion
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-2xl mx-auto">
            From 3D sculpted designs to minimal floral elegance, we bring your imagination to life. 
            Tell us your idea, and our chefs will bake it to perfection.
          </p>
        </div>
      </section>

      {/* 2. How it Works */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 mx-auto bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mb-4">
              <MessageCircle size={30} />
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">1. Share Your Idea</h3>
            <p className="text-gray-600 text-sm">Fill the form or WhatsApp us with your theme, inspiration pictures, and requirements.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 mx-auto bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mb-4">
              <Cake size={30} />
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">2. We Bake It Fresh</h3>
            <p className="text-gray-600 text-sm">Our expert bakers craft your custom cake using premium ingredients and exact designs.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-16 h-16 mx-auto bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mb-4">
              <Calendar size={30} />
            </div>
            <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">3. Delivered On Time</h3>
            <p className="text-gray-600 text-sm">We deliver your dream cake safely to your doorstep right on schedule.</p>
          </div>
        </div>
      </section>

      {/* 3. Form Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          
          {/* Left Image (Inspiration) */}
          <div className="relative min-h-[400px] hidden lg:block">
            <Image 
              src="https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1000&auto=format&fit=crop" 
              alt="Custom Cake Inspiration" 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <p className="text-white font-serif text-2xl">Let's create something beautiful together.</p>
            </div>
          </div>

          {/* Right Form */}
          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-serif font-bold text-gray-900 mb-2">Request a Custom Quote</h2>
            <p className="text-gray-500 mb-8 text-sm">Fill this form, and we will get back to you with pricing and availability within 24 hours.</p>

            {isSubmitted && (
              <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg border border-green-200 text-sm">
                Thank you! Your custom cake request has been submitted. We will contact you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text" required
                    value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input
                    type="tel" required
                    value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 outline-none"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Occasion</label>
                  <select
                    required
                    value={formData.occasion} onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 outline-none bg-white"
                  >
                    <option value="">Select Occasion</option>
                    <option value="Birthday">Birthday</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Baby Shower">Baby Shower</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Flavor Preference</label>
                  <select
                    required
                    value={formData.flavor} onChange={(e) => setFormData({ ...formData, flavor: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 outline-none bg-white"
                  >
                    <option value="">Select Flavor</option>
                    <option value="Chocolate">Belgian Chocolate</option>
                    <option value="Vanilla">Classic Vanilla</option>
                    <option value="Red Velvet">Red Velvet</option>
                    <option value="Fruit">Fresh Fruit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Design Details / Message</label>
                <textarea
                  required rows={4}
                  value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 outline-none resize-none"
                  placeholder="E.g., I want a 2-tier cake with pink roses and a 'Happy Birthday' topper..."
                ></textarea>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-gray-900 text-white font-semibold py-3.5 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  Submit Request
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppClick}
                  className="flex-1 bg-[#25D366] text-white font-semibold py-3.5 rounded-lg hover:bg-[#1ebe57] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Send on WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}