import Image from "next/image";
import { Container } from "@/app/components/common/Container";
import { Button } from "@/app/components/common/Button";
import { Camera } from "lucide-react";

const images = [
  // Updated Working Images
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85", // 1. Chocolate Cake
  "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=900&q=85", // 2. Cupcakes
  "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=900&q=85", // 3. Wedding Cake
  "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900&q=85", // 4. Cookies
  "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85", // 5. Cheesecake
  "/instagram-reel-dg2trm2ywz4.jpg", // 6. Provided Instagram reel
  "/instagram-post-dgwbr33y-5z.jpg", // 7. Provided Instagram post
  "/instagram-post-dgwaivoy-e9.jpg", // 8. Wedding cake post
  "/instagram-post-de2ktimmya.jpg", // 9. Heart cake post
];

const reelUrl = "https://www.instagram.com/reel/Dg2TRm2ywZ4/?utm_source=ig_web_copy_link";
const postUrl = "https://www.instagram.com/p/DgwbR33y_5z/?utm_source=ig_web_copy_link";
const weddingPostUrl = "https://www.instagram.com/p/DgwaIVOy-E9/?utm_source=ig_web_copy_link";
const heartPostUrl = "https://www.instagram.com/p/De2KtImymmA/?utm_source=ig_web_copy_link";

const getInstagramUrl = (index: number) => {
  if (index === 5) return reelUrl;
  if (index === 6) return postUrl;
  if (index === 7) return weddingPostUrl;
  if (index === 8) return heartPostUrl;
  return "https://instagram.com";
};

export function InstagramGallery() {
  return (
    <section className="py-16 md:py-24 bg-cream-100">
      <Container>
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl text-choco-900 mb-4">Follow Our Sweet Journey</h2>
          <p className="text-choco-600 text-lg">Tag us <span className="font-bold text-pink-500">@cakepalace</span> to get featured on our feed.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-9 gap-2 md:gap-4 mb-10">
          {images.map((src, index) => (
            <a
              key={index}
              href={getInstagramUrl(index)}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square rounded-2xl overflow-hidden group cursor-pointer border border-beige-100 shadow-sm bg-white"
            >
              <Image
                src={src}
                alt={index === 5 ? "Instagram reel by Cake Palace" : index >= 6 ? "Instagram post by Cake Palace" : `Instagram photo ${index + 1}`}
                fill
                className={`transition-transform duration-500 group-hover:scale-105 ${index >= 5 ? "object-contain bg-white p-1" : "object-cover"}`}
                sizes="(max-width: 768px) 50vw, 16vw"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-choco-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Camera className="w-8 h-8 text-cream-50" />
              </div>
            </a>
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