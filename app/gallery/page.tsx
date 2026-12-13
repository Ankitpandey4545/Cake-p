// app/gallery/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function GalleryPage() {
  // Demo images (Unsplash se li gayi hain)
  const cakes = [
    {
      id: 1,
      title: "Classic Red Velvet",
      category: "Birthday",
      image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Elegant Wedding Tier",
      category: "Wedding",
      image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Chocolate Truffle Delight",
      category: "Chocolate",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Fresh Fruit Cream",
      category: "Fruit",
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Custom Theme Cake",
      category: "Custom",
      image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Pastel Buttercream",
      category: "Designer",
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 7,
      title: "Decadent Cupcakes",
      category: "Desserts",
      image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: 8,
      title: "Minimalist Floral",
      category: "Anniversary",
      image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fdfaf5] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
          Our Cake Gallery
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Explore some of our recent creations. From elegant weddings to fun birthdays, 
          we bake memories that taste as good as they look.
        </p>
      </div>

      {/* Image Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cakes.map((cake) => (
          <div 
            key={cake.id} 
            className="group relative h-[300px] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            {/* Image */}
            <Image
              src={cake.image}
              alt={cake.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Overlay (Hover pe dikhega) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-pink-300 text-xs font-bold uppercase tracking-wider mb-1">
                {cake.category}
              </span>
              <h3 className="text-white font-serif font-bold text-xl mb-3">
                {cake.title}
              </h3>
              <Link 
                href="/shop" 
                className="inline-block bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-full w-fit hover:bg-pink-50 transition-colors"
              >
                Order Similar
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Call to Action */}
      <div className="max-w-3xl mx-auto text-center mt-20 bg-white p-10 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">
          Want something completely unique?
        </h2>
        <p className="text-gray-600 mb-6">
          We love bringing your ideas to life! Share your inspiration with us and our chefs will create a custom cake just for you.
        </p>
        <Link 
          href="/custom-cake" 
          className="inline-block bg-pink-500 text-white font-semibold px-8 py-3 rounded-full hover:bg-pink-600 transition-colors shadow-md"
        >
          Request a Custom Cake
        </Link>
      </div>

    </div>
  );
}