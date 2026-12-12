 import { Category } from "@/app/types";

export interface CategoryData {
  id: Category;
  name: string;
  image: string;
  description: string;
}

export const categories: CategoryData[] = [
  { id: "birthday", name: "Birthday Cakes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80", description: "Make their day special" },
  { id: "anniversary", name: "Anniversary Cakes", image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=600&q=80", description: "Celebrate love" },
  // Nayi working image
  { id: "wedding", name: "Wedding Cakes", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&q=80", description: "Elegant multi-tier bakes" },
  { id: "chocolate", name: "Chocolate Cakes", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80", description: "Rich & decadent" },
  { id: "designer", name: "Designer Cakes", image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&q=80", description: "Unique custom designs" },
  { id: "kids", name: "Kids Cakes", image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&q=80", description: "Fun & colorful" },
  { id: "cupcakes", name: "Cupcakes", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&q=80", description: "Perfect little treats" },
  { id: "cheesecakes", name: "Cheesecakes", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80", description: "Creamy & smooth" },
  { id: "pastries", name: "Pastries", image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&q=80", description: "Flaky & delicious" },
  { id: "brownies", name: "Brownies", image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=600&q=80", description: "Fudgy chocolate squares" },
  { id: "cookies", name: "Cookies", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80", description: "Freshly baked" },
  { id: "hampers", name: "Gift Hampers", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80", description: "Curated gift boxes" },
];