import Link from "next/link";
import { Container } from "@/app/components/common/Container";
import { SectionHeading } from "@/app/components/common/SectionHeading";
import { Button } from "@/app/components/common/Button";
import { products } from "@/app/data/products";
import { ProductCard } from "@/app/components/products/ProductCard";

export function Bestsellers() {
  // Filter bestsellers from data
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-cream-100">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <SectionHeading 
            title="Bestselling Cakes" 
            subtitle="Our most loved creations, baked fresh and ready to celebrate."
            align="left"
            className="mb-0"
          />
          <Link href="/shop">
            <Button variant="outline" className="hidden md:flex">View All Cakes</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-8 flex justify-center md:hidden">
          <Link href="/shop">
            <Button variant="outline" className="w-full">View All Cakes</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}