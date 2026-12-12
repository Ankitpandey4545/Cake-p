"use client";

import { useState, useEffect } from "react";
import { Star, Camera, User } from "lucide-react";
import { Button } from "@/app/components/common/Button";
import { formatPrice } from "@/app/lib/pricing";
import { toast } from "sonner";

interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  image?: string;
}

export function ProductReviews({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", rating: 5, text: "", image: "" });

  // Load reviews from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem(`reviews_${productId}`);
    if (saved) {
      setReviews(JSON.parse(saved));
    } else {
      // Default reviews
      const defaultReviews = [
        { id: "1", name: "Anjali S.", rating: 5, text: "Absolutely delicious! The cake was moist and the frosting was perfect. Highly recommended.", date: "2023-10-15" },
        { id: "2", name: "Rahul M.", rating: 4, text: "Very good taste, but delivery was a bit late. The design was exactly as shown.", date: "2023-10-10" },
      ];
      setReviews(defaultReviews);
      localStorage.setItem(`reviews_${productId}`, JSON.stringify(defaultReviews));
    }
  }, [productId]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.text) {
      return toast.error("Please fill your name and review.");
    }

    const newReview: Review = {
      id: Date.now().toString(),
      name: formData.name,
      rating: formData.rating,
      text: formData.text,
      date: new Date().toISOString().split("T")[0],
      image: formData.image || undefined,
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    localStorage.setItem(`reviews_${productId}`, JSON.stringify(updatedReviews));
    
    toast.success("Thank you! Your review has been added.");
    setFormData({ name: "", rating: 5, text: "", image: "" });
    setShowForm(false);
  };

  const averageRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length || 5;

  return (
    <div className="mt-16 pt-10 border-t border-beige-200">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="font-display text-3xl text-choco-900 mb-2">Customer Reviews</h2>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.round(averageRating) ? "fill-gold-400 text-gold-400" : "text-beige-300"}`} />
              ))}
            </div>
            <span className="font-bold text-choco-900">{averageRating.toFixed(1)}</span>
            <span className="text-choco-500 text-sm">({reviews.length} reviews)</span>
          </div>
        </div>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? "Cancel" : "Write a Review"}
        </Button>
      </div>

      {/* Write Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-cream-50 p-6 rounded-2xl border border-beige-200 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-choco-900 mb-1">Your Name</label>
              <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-choco-900 mb-1">Rating</label>
              <select value={formData.rating} onChange={(e) => setFormData({...formData, rating: Number(e.target.value)})} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50">
                <option value="5">5 Stars - Excellent</option>
                <option value="4">4 Stars - Good</option>
                <option value="3">3 Stars - Average</option>
                <option value="2">2 Stars - Poor</option>
                <option value="1">1 Star - Terrible</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-choco-900 mb-1">Your Review</label>
            <textarea required value={formData.text} onChange={(e) => setFormData({...formData, text: e.target.value})} rows={3} className="w-full p-3 rounded-xl border border-beige-200 focus:outline-none focus:border-pink-500 bg-cream-50" placeholder="Tell us about the taste, design, and delivery..."></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-choco-900 mb-1">Upload Photo (Optional)</label>
            <div className="border-2 border-dashed border-beige-300 rounded-xl p-4 text-center hover:bg-beige-50 transition-colors cursor-pointer relative">
              <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              {formData.image ? (
                <span className="text-green-600 text-sm font-medium flex items-center justify-center gap-2"><Camera className="w-4 h-4"/> Image attached</span>
              ) : (
                <span className="text-choco-500 text-sm flex items-center justify-center gap-2"><Camera className="w-4 h-4"/> Click to upload</span>
              )}
            </div>
          </div>
          <Button type="submit" className="w-full">Submit Review</Button>
        </form>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="bg-cream-50 p-6 rounded-2xl border border-beige-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-choco-900">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-choco-900 text-sm">{review.name}</h4>
                  <p className="text-xs text-choco-500">{new Date(review.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-gold-400 text-gold-400" : "text-beige-300"}`} />
                ))}
              </div>
            </div>
            <p className="text-choco-600 text-sm leading-relaxed mb-4">{review.text}</p>
            {review.image && (
              <div className="relative w-full max-w-sm h-48 rounded-xl overflow-hidden border border-beige-200">
                <img src={review.image} alt="Review" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}