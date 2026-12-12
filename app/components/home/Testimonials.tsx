import { Container } from "@/app/components/common/Container";
import { SectionHeading } from "@/app/components/common/SectionHeading";
import { FadeIn } from "@/app/components/common/FadeIn";
import { Star, Quote } from "lucide-react";

const reviews = [
  { id: 1, name: "Anjali Sharma", rating: 5, text: "Absolutely stunning cake! The design was exactly what I wanted for my daughter's birthday. The taste was out of this world.", role: "Birthday Order" },
  { id: 2, name: "Rohan Mehta", rating: 5, text: "Ordered the red velvet for our anniversary. It was the perfect blend of moist sponge and creamy frosting. Highly recommended!", role: "Anniversary Order" },
  { id: 3, name: "Priya Desai", rating: 5, text: "The custom cake we ordered for our wedding was the highlight of the evening. Not only did it look elegant, but it tasted divine.", role: "Wedding Order" },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-beige-50">
      <Container>
        <SectionHeading 
          title="Sweet Words From Our Customers" 
          subtitle="Don't just take our word for it. Here's what our happy customers have to say."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <FadeIn key={review.id} delay={index * 0.1}>
              <div className="bg-cream-50 p-8 rounded-[2rem] shadow-soft h-full flex flex-col relative">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-beige-200" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                
                <p className="text-choco-700 text-sm leading-relaxed mb-6 flex-1 z-10 relative">
                  "{review.text}"
                </p>
                
                <div className="flex items-center gap-3 pt-6 border-t border-beige-100 mt-auto">
                  <div className="w-10 h-10 rounded-full bg-pink-200 flex items-center justify-center text-choco-900 font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-choco-900 text-sm">{review.name}</h4>
                    <p className="text-xs text-choco-500">{review.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}