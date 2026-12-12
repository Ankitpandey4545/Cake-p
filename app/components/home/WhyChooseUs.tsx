import { Container } from "@/app/components/common/Container";
import { SectionHeading } from "@/app/components/common/SectionHeading";
import { FadeIn } from "@/app/components/common/FadeIn";
import { Cake, Leaf, Heart, Palette, Package, Truck } from "lucide-react";

const features = [
  { icon: Cake, title: "Freshly Baked Daily", desc: "We bake our cakes every morning to ensure maximum freshness." },
  { icon: Leaf, title: "Premium Ingredients", desc: "Only the finest Belgian chocolates, real butter, and fresh fruits." },
  { icon: Heart, title: "Handcrafted with Love", desc: "Every cake is meticulously handcrafted by our expert pastry chefs." },
  { icon: Palette, title: "Customised Designs", desc: "Tell us your theme, and we will design a unique cake just for you." },
  { icon: Package, title: "Safe Packaging", desc: "Sturdy and elegant packaging to keep your cake safe during transit." },
  { icon: Truck, title: "Timely Delivery", desc: "On-time delivery guaranteed, so your celebration is never delayed." },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-cream-100">
      <Container>
        <SectionHeading 
          title="Why Choose Cake Palace?" 
          subtitle="We don't just bake cakes; we craft memorable experiences."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <FadeIn key={index} delay={index * 0.1}>
              <div className="bg-cream-50 p-8 rounded-[2rem] border border-beige-100 shadow-soft hover:shadow-hover transition-shadow duration-300 flex flex-col items-center text-center group">
                <div className="w-16 h-16 rounded-2xl bg-beige-100 flex items-center justify-center mb-6 text-choco-900 group-hover:bg-pink-100 group-hover:text-pink-500 transition-colors duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl font-semibold text-choco-900 mb-3">{feature.title}</h3>
                <p className="text-choco-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}