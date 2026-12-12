 import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-cream-100">
        <div className="animate-pulse text-choco-900 font-semibold text-xl">Loading Cakes...</div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}