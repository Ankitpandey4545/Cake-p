import Image from "next/image";
import Link from "next/link";
import { Button } from "@/app/components/common/Button";
import { Container } from "@/app/components/common/Container";
import { Sparkles } from "lucide-react";

export function CustomCakeTeaser() {
  return (
    <section className="py-20 bg-beige-100 overflow-hidden">
      <Container>
        <div className="bg-choco-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row relative">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 p-10 md:p-16 lg:p-20 flex flex-col justify-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-cream-50 text-sm font-medium mb-6 w-fit">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Bespoke Cakes</span>
            </div>
            
            <h2 className="font-display text-4xl md:text-5xl text-cream-50 leading-tight mb-6">
              Your Imagination. <br />
              <span className="text-pink-300 italic">Our Creation.</span>
            </h2>
            
            <p className="text-cream-200 text-lg mb-8 max-w-md">
              Have a specific theme, flavor, or design in mind? Our master bakers will bring your vision to life with a completely custom, handcrafted cake.
            </p>
            
            <Link href="/custom-cake">
              <Button size="lg" variant="secondary" className="w-fit">
                Request Custom Cake
              </Button>
            </Link>
          </div>

          {/* Image Content */}
          <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80"
              alt="Custom Floral Cake"
              fill
              className="object-cover"
            />
            {/* Overlay gradient to blend with dark section */}
            <div className="absolute inset-0 bg-gradient-to-t from-choco-900 via-transparent to-transparent lg:bg-gradient-to-r lg:from-choco-900 lg:via-transparent lg:to-transparent opacity-80" />
          </div>

        </div>
      </Container>
    </section>
  );
}