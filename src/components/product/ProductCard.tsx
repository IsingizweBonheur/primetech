"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/ui/Toast";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, isInCart } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    addToast(`${product.name.split(" - ")[0]} added to cart`);
  };

  const effectivePrice = product.discountPrice ?? product.price;
  const inCart = isInCart(product.id);

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="bg-white rounded-card shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden h-full flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-cream">
          {/* Badges */}
          {product.badges.length > 0 && (
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {product.badges.map((badge) => (
                <Badge key={badge} type={badge} />
              ))}
            </div>
          )}

          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            className="object-cover p-4 group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          {/* Color Variants */}
          {product.colorVariants && product.colorVariants.length > 0 && (
            <div className="flex gap-1.5 mb-2">
              {product.colorVariants.map((color) => (
                <span
                  key={color}
                  className="w-3.5 h-3.5 rounded-full border border-border"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}

          {/* Title */}
          <h3 className="text-sm font-medium text-text-primary line-clamp-2 mb-auto leading-snug">
            {product.name}
          </h3>

          {/* Price + Cart */}
          <div className="flex items-center justify-between mt-3 pt-2">
            <div>
              {product.discountPrice && (
                <span className="text-text-muted line-through text-xs mr-1.5">
                  {formatPrice(product.price)}
                </span>
              )}
              <span className="text-primary font-bold text-base">
                {formatPrice(effectivePrice)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-button text-xs font-medium transition-all duration-200 ${
                inCart
                  ? "bg-sage text-white"
                  : "bg-primary text-white hover:bg-primary-light"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Cart
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
