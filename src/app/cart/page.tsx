"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export default function CartPage() {
  const { state, updateQuantity, removeItem } = useCart();

  const deliveryFee = state.totalPrice > 500 ? 0 : 15;
  const grandTotal = state.totalPrice + deliveryFee;

  if (state.items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />
        <div className="text-center py-20">
          <svg
            className="w-20 h-20 text-text-muted mx-auto mb-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Your cart is empty</h1>
          <p className="text-text-muted mb-8">
            Looks like you haven&apos;t added any products yet.
          </p>
          <Button variant="primary" size="lg" href="/shop">
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />

      <h1 className="text-2xl font-bold text-text-primary mb-8">
        Shopping Cart ({state.totalItems} {state.totalItems === 1 ? "item" : "items"})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {state.items.map((item) => {
            const price = item.product.discountPrice ?? item.product.price;
            return (
              <div
                key={item.product.id}
                className="flex gap-4 bg-white rounded-card shadow-card p-4"
              >
                <Link
                  href={`/product/${item.product.slug}`}
                  className="w-24 h-24 md:w-28 md:h-28 bg-cream rounded-lg overflow-hidden flex-shrink-0 relative"
                >
                  <Image
                    src={item.product.images[0].src}
                    alt={item.product.images[0].alt}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${item.product.slug}`}
                    className="text-sm font-medium text-text-primary hover:text-primary transition-colors line-clamp-2"
                  >
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-text-muted mt-1">
                    {item.product.brand} | {item.product.conditionGrade === "New" ? "Brand New" : `Grade ${item.product.conditionGrade}`}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-border rounded-button">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-text-secondary hover:text-primary"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-text-secondary hover:text-primary"
                        disabled={item.quantity >= item.product.stockQty}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-xs text-error hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-text-primary">
                    {formatPrice(price * item.quantity)}
                  </p>
                  {item.quantity > 1 && (
                    <p className="text-xs text-text-muted mt-0.5">
                      {formatPrice(price)} each
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-card shadow-card p-6 sticky top-24">
            <h2 className="text-lg font-bold text-text-primary mb-4">Order Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Subtotal</span>
                <span className="font-medium">{formatPrice(state.totalPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Delivery</span>
                <span className="font-medium">
                  {deliveryFee === 0 ? (
                    <span className="text-success">Free</span>
                  ) : (
                    formatPrice(deliveryFee)
                  )}
                </span>
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-text-muted">
                  Free delivery on orders over {formatPrice(500)}
                </p>
              )}
              <div className="border-t border-border pt-3 flex justify-between">
                <span className="font-bold text-text-primary">Total</span>
                <span className="font-bold text-primary text-lg">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              href="/checkout"
              className="w-full mt-6"
            >
              Proceed to Checkout
            </Button>

            <Link
              href="/shop"
              className="block text-center text-sm text-primary font-medium mt-4 hover:underline"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
