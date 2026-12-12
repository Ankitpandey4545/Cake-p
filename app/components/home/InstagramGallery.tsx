 import Image from "next/image";
import { Container } from "@/app/components/common/Container";
import { Button } from "@/app/components/common/Button";
import { Camera } from "lucide-react";

const images = [
  // Naye Working Images
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80", // 1. Chocolate Cake
  "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&q=80", // 2. Cupcakes
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80", // 3. Wedding Cake
  "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&q=80", // 4. Cookies/Pastries
  "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80", // 5. Cheesecake
  "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=400&q=80", // 6. Red Velvet
];

export function InstagramGallery() {
  return (
    <section className="py-16 md:py-24 bg-cream-100">
      <Container>
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl text-choco-900 mb-4">Follow Our Sweet Journey</h2>
          <p className="text-choco-600 text-lg">Tag us <span className="font-bold text-pink-500">@cakepalace</span> to get featured on our feed.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4 mb-10">
          {images.map((src, index) => (
            <div key={index} className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer border border-beige-100 shadow-sm">
              <Image
                src={src}
                alt={`Instagram photo ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 16vw"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-choco-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Camera className="w-8 h-8 text-cream-50" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="gap-2">
              <Camera className="w-4 h-4" /> Follow Us on Instagram
            </Button>
          </a>
        </div>
      </Container>
    </section>
  );
}