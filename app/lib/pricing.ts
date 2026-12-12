 import { Weight } from "@/app/types";

export function calculatePrice(basePrice: number, weight: Weight): number {
  switch (weight) {
    case "500g":
      return basePrice;
    case "1kg":
      return Math.round(basePrice * 1.8);
    case "1.5kg":
      return Math.round(basePrice * 2.5);
    case "2kg":
      return Math.round(basePrice * 3.2);
    default:
      return basePrice;
  }
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}