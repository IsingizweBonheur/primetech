import Link from "next/link";
import { products } from "@/lib/data/products";
import { ProductGrid } from "@/components/product/ProductGrid";

export function FeaturedProducts() {
  const bestSellers = products
    .filter((p) => p.badges.includes("Bestseller") || p.badges.includes("Customer Favorite"))
    .slice(0, 4);

  // Fallback to first 4 products if no bestsellers
  const featured = bestSellers.length >= 4 ? bestSellers : products.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-text-muted text-sm mb-1">Tech Essentials Premium Quality</p>
          <h2 className="text-xl md:text-2xl font-bold text-text-primary">
            Bestselling{" "}
            <span className="font-light">✦</span>{" "}
            <span className="font-bold">Products</span>
          </h2>
        </div>
        <Link
          href="/shop"
          className="hidden sm:flex items-center gap-1 text-sm text-primary font-medium hover:gap-2 transition-all"
        >
          More products
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      <ProductGrid products={featured} columns={4} />

      {/* Mobile "More products" link */}
      <div className="sm:hidden mt-6 text-center">
        <Link
          href="/shop"
          className="inline-flex items-center gap-1 text-sm text-primary font-medium"
        >
          View all products →
        </Link>
      </div>
    </section>
  );
}
