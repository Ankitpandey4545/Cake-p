export type Category =
  | "birthday"
  | "anniversary"
  | "wedding"
  | "chocolate"
  | "designer"
  | "kids"
  | "cupcakes"
  | "cheesecakes"
  | "pastries"
  | "brownies"
  | "cookies"
  | "hampers";

export type Flavour =
  | "chocolate"
  | "vanilla"
  | "strawberry"
  | "red-velvet"
  | "butterscotch"
  | "pineapple"
  | "mango"
  | "pistachio";

export type Weight = "500g" | "1kg" | "1.5kg" | "2kg";
export type CakeType = "eggless" | "regular";

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  basePrice: number;
  images: string[];
  category: Category;
  flavours: Flavour[];
  weights: Weight[];
  cakeTypes: CakeType[];
  rating: number;
  reviewCount: number;
  isBestseller: boolean;
  isNew: boolean;
  tags: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  slug?: string;
  name: string;
  image: string;
  price: number;
  weight: Weight;
  flavour: Flavour;
  cakeType: CakeType;
  message?: string;
  quantity: number;
}