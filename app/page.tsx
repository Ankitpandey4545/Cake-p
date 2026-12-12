 import { Hero } from "@/app/components/home/Hero";
import { CategoryGrid } from "@/app/components/home/CategoryGrid";
import { Bestsellers } from "@/app/components/home/Bestsellers";
import { CustomCakeTeaser } from "@/app/components/home/CustomCakeTeaser";
import { WhyChooseUs } from "@/app/components/home/WhyChooseUs";
import { Testimonials } from "@/app/components/home/Testimonials";
import { InstagramGallery } from "@/app/components/home/InstagramGallery";
import { Newsletter } from "@/app/components/layout/Newsletter";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <CategoryGrid />
      <Bestsellers />
      <CustomCakeTeaser />
      <WhyChooseUs />
      <Testimonials />
      <InstagramGallery />
      <Newsletter />
    </div>
  );
}