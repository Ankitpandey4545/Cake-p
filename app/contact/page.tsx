 // app/contact/page.tsx
"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Yahan aap apna backend API (jaise Supabase ya EmailJS) connect kar sakte hain
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
          Get in Touch
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Have a question about our cakes, need a custom design, or just want to say hello? 
          We'd love to hear from you!
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Side: Contact Information */}
        <div className="space-y-8">
          {/* Info Card */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-pink-50 p-3 rounded-full text-pink-500 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Our Location</h3>
                  {/* Yahan Location Gurugram update ki hai */}
                  <p className="text-gray-600 mt-1">123 Cake Street, Sector 29,<br />Gurugram, Haryana 122001</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-pink-50 p-3 rounded-full text-pink-500 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Phone Number</h3>
                  <p className="text-gray-600 mt-1">+91 85888 95544</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-pink-50 p-3 rounded-full text-pink-500 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email Address</h3>
                  <p className="text-gray-600 mt-1">hello@cakepalace.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Store Hours Card */}
          <div className="bg-[#5e4a42] p-8 rounded-2xl shadow-sm text-white">
            <div className="flex items-center gap-3 mb-6">
              <Clock size={24} className="text-pink-300" />
              <h2 className="text-2xl font-serif font-bold">Store Hours</h2>
            </div>
            <div className="space-y-3 text-gray-200">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Monday - Friday</span>
                <span className="font-semibold text-white">9:00 AM - 9:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>Saturday</span>
                <span className="font-semibold text-white">10:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold text-white">10:00 AM - 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100 h-fit">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-6">Send us a Message</h2>
          
          {isSubmitted && (
            <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg border border-green-200 flex items-center gap-2">
              <span className="text-xl">🎉</span> 
              <p>Thank you! Your message has been sent successfully. We will get back to you soon.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none transition-all"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
              <textarea
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none transition-all resize-none"
                placeholder="How can we help you? (Cake design, bulk order, etc.)"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 bg-pink-500 text-white font-semibold py-3.5 rounded-lg hover:bg-pink-600 transition-colors shadow-md"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}