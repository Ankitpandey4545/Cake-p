// app/components/cart/CartDrawer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCartStore } from "@/app/store/cartStore";
import { formatPrice } from "@/app/lib/pricing";

export function CartDrawer() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const isCartOpen = useCartStore((state) => state.isCartOpen);
  const closeCart = useCartStore((state) => state.closeCart);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  if (!isCartOpen) return null;

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const goToCheckout = () => {
    closeCart();
    router.push("/checkout");
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="absolute inset-0 bg-choco-900/50 backdrop-blur-sm"
        onClick={closeCart}
      />

      <aside className="relative z-[110] flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl">
        <div className="flex items-center justify-between border-b border-beige-200 p-5">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-pink-500" />
            <h2 className="font-display text-xl font-bold text-choco-900">Your Cart</h2>
            <span className="rounded-full bg-pink-100 px-2 py-0.5 text-xs font-bold text-pink-600">
              {cartCount}
            </span>
          </div>
          <button onClick={closeCart} aria-label="Close cart" className="rounded-full p-2 text-choco-500 hover:bg-beige-100">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-choco-500">
              <ShoppingBag size={64} className="mb-4 text-beige-300" />
              <p className="text-lg font-medium">Your cart is empty</p>
              <button onClick={closeCart} className="mt-4 rounded-full bg-pink-500 px-6 py-2 font-semibold text-white hover:bg-pink-600">
                Continue Shopping
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="relative flex gap-4 rounded-2xl border border-beige-100 bg-white p-3">
                <Link
                  href={item.slug ? `/products/${item.slug}` : "/shop"}
                  onClick={closeCart}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-beige-100"
                  aria-label={`View ${item.name}`}
                >
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between pr-7">
                  <Link href={item.slug ? `/products/${item.slug}` : "/shop"} onClick={closeCart} className="hover:text-pink-500">
                    <h3 className="line-clamp-2 font-semibold leading-tight text-choco-900">{item.name}</h3>
                  </Link>
                  <p className="mt-1 text-xs capitalize text-choco-500">
                    {item.weight} • {item.flavour.replace("-", " ")} • {item.cakeType}
                  </p>
                  <p className="mt-1 font-bold text-pink-500">{formatPrice(item.price * item.quantity)}</p>

                  <div className="mt-2 flex items-center gap-3">
                    <button
                      onClick={() => item.quantity <= 1 ? removeItem(item.key) : updateQuantity(item.key, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-beige-200 text-choco-500 hover:border-pink-300 hover:text-pink-500"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-4 text-center text-sm font-medium text-choco-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-beige-200 text-choco-500 hover:border-pink-300 hover:text-pink-500"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeItem(item.key)}
                  className="absolute right-3 top-3 text-choco-400 hover:text-red-500"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="shrink-0 border-t border-beige-200 bg-cream-50 p-6">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-choco-600">Subtotal</span>
              <span className="text-2xl font-bold text-choco-900">{formatPrice(cartTotal)}</span>
            </div>
            <p className="mb-5 text-xs text-choco-500">Delivery and checkout details are shown at the next step.</p>
            <button
              onClick={goToCheckout}
              className="flex w-full items-center justify-center rounded-xl bg-choco-900 py-4 font-semibold text-cream-50 shadow-lg transition-colors hover:bg-choco-700"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}