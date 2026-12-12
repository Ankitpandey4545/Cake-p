 import { Product } from "@/app/types";

export const products: Product[] = [
  {
    id: "p1", slug: "classic-chocolate-truffle",
    name: "Classic Chocolate Truffle",
    shortDescription: "Rich dark chocolate layers with silky ganache.",
    description: "Our signature chocolate truffle cake is made with premium Belgian dark chocolate, layered with moist chocolate sponge and coated with a velvety smooth ganache. A timeless classic for every chocolate lover.",
    basePrice: 850,
    // Nayi images
    images: ["https://images.unsplash.com/photo-1515037893149-de7f840978e2?w=800&q=80", "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80"],
    category: "chocolate", flavours: ["chocolate"], weights: ["500g", "1kg", "1.5kg", "2kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.8, reviewCount: 124, isBestseller: true, isNew: false,
    tags: ["bestseller", "chocolate", "classic"]
  },
  {
    id: "p2", slug: "red-velvet-dream",
    name: "Red Velvet Dream",
    shortDescription: "Velvety red sponge with cream cheese frosting.",
    description: "A romantic classic, our Red Velvet Dream features rich red cocoa sponge layered with our signature tangy cream cheese frosting. Perfect for special occasions.",
    basePrice: 950,
    images: ["https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&q=80", "https://images.unsplash.com/photo-1586985289906-406988974504?w=800&q=80"],
    category: "birthday", flavours: ["red-velvet"], weights: ["500g", "1kg", "1.5kg", "2kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.9, reviewCount: 210, isBestseller: true, isNew: false,
    tags: ["red-velvet", "romantic", "birthday"]
  },
  {
    id: "p3", slug: "fresh-strawberry-gateau",
    name: "Fresh Strawberry Gateau",
    shortDescription: "Light vanilla sponge with fresh strawberries.",
    description: "Soft vanilla sponge layered with whipped cream and fresh seasonal strawberries. A light, refreshing choice for summer celebrations.",
    basePrice: 800,
    images: ["https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80", "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&q=80"],
    category: "birthday", flavours: ["strawberry", "vanilla"], weights: ["500g", "1kg", "1.5kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.7, reviewCount: 89, isBestseller: false, isNew: false,
    tags: ["strawberry", "fresh", "summer"]
  },
  {
    id: "p4", slug: "royal-wedding-tier",
    name: "Royal Wedding Tier",
    shortDescription: "Elegant three-tier floral cake.",
    description: "A show-stopping three-tier cake adorned with delicate sugar flowers. Perfect for weddings and grand celebrations. Fully customizable flavors.",
    basePrice: 5500,
    images: ["https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80", "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80"],
    category: "wedding", flavours: ["vanilla", "chocolate"], weights: ["2kg"],
    cakeTypes: ["regular"], rating: 5.0, reviewCount: 42, isBestseller: true, isNew: false,
    tags: ["wedding", "premium", "custom"]
  },
  {
    id: "p5", slug: "salted-caramel-cheesecake",
    name: "Salted Caramel Cheesecake",
    shortDescription: "Creamy baked cheesecake with caramel swirl.",
    description: "Baked to perfection, this creamy New York-style cheesecake is swirled with rich salted caramel and topped with a buttery biscuit crumb.",
    basePrice: 1100,
    images: ["https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80", "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80"],
    category: "cheesecakes", flavours: ["butterscotch", "vanilla"], weights: ["500g", "1kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.9, reviewCount: 156, isBestseller: true, isNew: false,
    tags: ["cheesecake", "caramel", "premium"]
  },
  {
    id: "p6", slug: "unicorn-magic-cake",
    name: "Unicorn Magic Cake",
    shortDescription: "Colorful rainbow cake for kids.",
    description: "A magical six-layer rainbow cake covered in fluffy vanilla frosting and adorned with a golden unicorn horn and edible glitter.",
    basePrice: 1200,
    images: ["https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=800&q=80", "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80"],
    category: "kids", flavours: ["vanilla"], weights: ["1kg", "1.5kg", "2kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.8, reviewCount: 75, isBestseller: false, isNew: true,
    tags: ["kids", "colorful", "unicorn"]
  },
  {
    id: "p7", slug: "assorted-cupcake-box",
    name: "Assorted Cupcake Box",
    shortDescription: "Set of 6 gourmet cupcakes.",
    description: "A box of six beautifully decorated cupcakes in assorted flavors: vanilla, chocolate, red velvet, and more. Perfect for gifting.",
    basePrice: 450,
    images: ["https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80", "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80"],
    category: "cupcakes", flavours: ["chocolate", "vanilla", "red-velvet"], weights: ["500g"],
    cakeTypes: ["eggless", "regular"], rating: 4.6, reviewCount: 312, isBestseller: true, isNew: false,
    tags: ["cupcakes", "gift", "assorted"]
  },
  {
    id: "p8", slug: "fudgy-walnut-brownies",
    name: "Fudgy Walnut Brownies",
    shortDescription: "Intense chocolate brownies with walnuts.",
    description: "Dense, gooey, and intensely chocolatey. Our brownies are loaded with premium walnuts and baked to fudgy perfection.",
    basePrice: 550,
    images: ["https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=800&q=80", "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80"],
    category: "brownies", flavours: ["chocolate"], weights: ["500g"],
    cakeTypes: ["eggless"], rating: 4.7, reviewCount: 180, isBestseller: false, isNew: false,
    tags: ["brownies", "walnut", "fudgy"]
  },
  {
    id: "p9", slug: "butterscotch-crunch",
    name: "Butterscotch Crunch",
    shortDescription: "Creamy butterscotch with praline crunch.",
    description: "Golden sponge soaked in butterscotch syrup, layered with silky butterscotch cream and crunchy caramelized praline bits.",
    basePrice: 900,
    images: ["https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&q=80", "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80"],
    category: "birthday", flavours: ["butterscotch"], weights: ["500g", "1kg", "1.5kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.5, reviewCount: 67, isBestseller: false, isNew: false,
    tags: ["butterscotch", "crunch", "classic"]
  },
  {
    id: "p10", slug: "mango-mousse-cake",
    name: "Mango Mousse Cake",
    shortDescription: "Light mango mousse on vanilla sponge.",
    description: "A refreshing summer treat featuring airy mango mousse made with Alphonso mangoes, layered over soft vanilla sponge.",
    basePrice: 950,
    images: ["https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80", "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&q=80"],
    category: "designer", flavours: ["mango", "vanilla"], weights: ["500g", "1kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.8, reviewCount: 55, isBestseller: false, isNew: true,
    tags: ["mango", "mousse", "summer"]
  },
  {
    id: "p11", slug: "hazelnut-ferrero",
    name: "Hazelnut Ferrero",
    shortDescription: "Chocolate hazelnut cake with Ferrero.",
    description: "Decadent chocolate sponge with hazelnut cream, covered in chocolate ganache and topped with whole Ferrero Rocher chocolates.",
    basePrice: 1350,
    images: ["https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80", "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"],
    category: "anniversary", flavours: ["chocolate"], weights: ["1kg", "1.5kg", "2kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.9, reviewCount: 201, isBestseller: true, isNew: false,
    tags: ["hazelnut", "premium", "chocolate"]
  },
  {
    id: "p12", slug: "classic-pineapple-cake",
    name: "Classic Pineapple Cake",
    shortDescription: "Light and fluffy pineapple sponge.",
    description: "A crowd favorite. Soft vanilla sponge layered with fresh whipped cream and juicy pineapple chunks. Light, refreshing, and perfect for any occasion.",
    basePrice: 750,
    images: ["https://images.unsplash.com/photo-1586985289906-406988974504?w=800&q=80", "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80"],
    category: "birthday", flavours: ["pineapple"], weights: ["500g", "1kg", "1.5kg", "2kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.6, reviewCount: 340, isBestseller: true, isNew: false,
    tags: ["pineapple", "classic", "light"]
  },
  {
    id: "p13", slug: "chocolate-truffle-pastry",
    name: "Chocolate Truffle Pastry",
    shortDescription: "Single serving chocolate pastry.",
    description: "Individual portion of our famous chocolate truffle cake. Rich, moist, and perfect for a quick sweet fix.",
    basePrice: 150,
    images: ["https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=800&q=80", "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=800&q=80"],
    category: "pastries", flavours: ["chocolate"], weights: ["500g"],
    cakeTypes: ["eggless", "regular"], rating: 4.7, reviewCount: 412, isBestseller: true, isNew: false,
    tags: ["pastry", "single", "chocolate"]
  },
  {
    id: "p14", slug: "double-chocolate-chip-cookies",
    name: "Double Chocolate Chip Cookies",
    shortDescription: "Pack of 6 chewy chocolate cookies.",
    description: "Chewy centers with crispy edges, loaded with double chocolate chips. Baked fresh daily.",
    basePrice: 300,
    images: ["https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80", "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=800&q=80"],
    category: "cookies", flavours: ["chocolate"], weights: ["500g"],
    cakeTypes: ["eggless"], rating: 4.8, reviewCount: 290, isBestseller: false, isNew: false,
    tags: ["cookies", "chocolate", "chewy"]
  },
  {
    id: "p15", slug: "luxury-gift-hamper",
    name: "Luxury Gift Hamper",
    shortDescription: "Premium assortment of bakes.",
    description: "An elegant gift box featuring an assortment of our best-selling brownies, cookies, and mini pastries. Beautifully packaged for special gifting.",
    basePrice: 1800,
    images: ["https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80", "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&q=80"],
    category: "hampers", flavours: ["chocolate", "vanilla"], weights: ["1kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.9, reviewCount: 88, isBestseller: true, isNew: false,
    tags: ["hamper", "luxury", "assorted"]
  },
  {
    id: "p16", slug: "pistachio-rose-cake",
    name: "Pistachio Rose Cake",
    shortDescription: "Elegant pistachio sponge with rose cream.",
    description: "A sophisticated blend of ground pistachios and delicate rose water, layered with light rose-scented cream. A truly unique flavor experience.",
    basePrice: 1450,
    images: ["https://images.unsplash.com/photo-1522339761512-463ef4b929cd?w=800&q=80", "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80"],
    category: "anniversary", flavours: ["pistachio", "vanilla"], weights: ["500g", "1kg", "1.5kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.7, reviewCount: 34, isBestseller: false, isNew: true,
    tags: ["pistachio", "rose", "premium"]
  },
  {
    id: "p17", slug: "black-forest-cake",
    name: "Black Forest Cake",
    shortDescription: "Classic chocolate and cherry cake.",
    description: "A retro favorite featuring chocolate sponge, whipped cream, and dark cherries, topped with chocolate shavings.",
    basePrice: 850,
    images: ["https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80", "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"],
    category: "chocolate", flavours: ["chocolate", "strawberry"], weights: ["500g", "1kg", "1.5kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.6, reviewCount: 178, isBestseller: false, isNew: false,
    tags: ["black-forest", "chocolate", "cherry"]
  },
  {
    id: "p18", slug: "minimalist-floral-cake",
    name: "Minimalist Floral Cake",
    shortDescription: "Elegant single-tier floral design.",
    description: "Simple, sophisticated, and beautiful. A smooth buttercream cake decorated with delicate fresh or sugar flowers. Perfect for intimate celebrations.",
    basePrice: 1650,
    images: ["https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80", "https://images.unsplash.com/photo-1522339761512-463ef4b929cd?w=800&q=80"],
    category: "designer", flavours: ["vanilla", "chocolate"], weights: ["1kg", "1.5kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.8, reviewCount: 61, isBestseller: false, isNew: true,
    tags: ["designer", "floral", "minimalist"]
  },
  {
    id: "p19", slug: "blueberry-cheesecake",
    name: "Blueberry Cheesecake",
    shortDescription: "Baked cheesecake with blueberry compote.",
    description: "Creamy baked cheesecake on a graham cracker crust, topped with sweet and tart blueberry compote.",
    basePrice: 1150,
    images: ["https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80", "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80"],
    category: "cheesecakes", flavours: ["vanilla", "strawberry"], weights: ["500g", "1kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.8, reviewCount: 110, isBestseller: false, isNew: false,
    tags: ["cheesecake", "blueberry", "baked"]
  },
  {
    id: "p20", slug: "rainbow-sprinkle-cake",
    name: "Rainbow Sprinkle Cake",
    shortDescription: "Fun vanilla cake with sprinkles.",
    description: "A colorful vanilla cake covered in white frosting and loaded with rainbow sprinkles. Guaranteed to bring a smile.",
    basePrice: 900,
    images: ["https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=800&q=80", "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80"],
    category: "kids", flavours: ["vanilla"], weights: ["500g", "1kg", "1.5kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.7, reviewCount: 145, isBestseller: false, isNew: false,
    tags: ["rainbow", "kids", "sprinkles"]
  },
  {
    id: "p21", slug: "matcha-white-chocolate",
    name: "Matcha White Chocolate",
    shortDescription: "Earthy matcha paired with sweet white chocolate.",
    description: "For the adventurous palate. Premium Japanese matcha sponge layered with sweet white chocolate ganache.",
    basePrice: 1400,
    images: ["https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&q=80", "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?w=800&q=80"],
    category: "designer", flavours: ["pistachio", "vanilla"], weights: ["500g", "1kg"],
    cakeTypes: ["eggless", "regular"], rating: 4.6, reviewCount: 28, isBestseller: false, isNew: true,
    tags: ["matcha", "designer", "unique"]
  }
];