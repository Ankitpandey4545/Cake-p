import { Category } from "@/app/types";

export interface CategoryData {
  id: Category;
  name: string;
  image: string;
  description: string;
}

export const categories: CategoryData[] = [
  { id: "birthday", name: "Birthday Cakes", image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=900&q=85", description: "Make their day special" },
  { id: "anniversary", name: "Anniversary Cakes", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=900&q=85", description: "Celebrate love" },
  { id: "wedding", name: "Wedding Cakes", image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=900&q=85", description: "Elegant multi-tier bakes" },
  { id: "chocolate", name: "Chocolate Cakes", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&q=85", description: "Rich & decadent" },
  { id: "designer", name: "Designer Cakes", image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=900&q=85", description: "Unique custom designs" },
  { id: "kids", name: "Kids Cakes", image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900&q=85", description: "Fun & colorful" },
  { id: "cupcakes", name: "Cupcakes", image: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=900&q=85", description: "Perfect little treats" },
  { id: "cheesecakes", name: "Cheesecakes", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=85", description: "Creamy & smooth" },
  { id: "pastries", name: "Pastries", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900&q=85", description: "Flaky & delicious" },
  { id: "brownies", name: "Brownies", image: "/brownies-category.jpg", description: "Fudgy chocolate squares" },
  { id: "cookies", name: "Cookies", image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=900&q=85", description: "Freshly baked" },
  { id: "hampers", name: "Gift Hampers", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900&q=85", description: "Curated gift boxes" },
];