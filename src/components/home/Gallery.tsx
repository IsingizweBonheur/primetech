import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data/products";

export function Gallery() {
  const galleryProducts = products.slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-text-muted text-sm mb-1">
            Explore Our Collection
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-text-primary">
            Featured{" "}
            <span className="font-light">✦</span>{" "}
            <span className="font-bold">Gallery</span>
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-colors"
            aria-label="Scroll left"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-muted hover:border-primary hover:text-primary transition-colors"
            aria-label="Scroll right"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="flex overflow-x-auto gap-4 pb-4 hide-scrollbar snap-x snap-mandatory">
        {galleryProducts.map((product) => (
          <Link
            key={product.id}
            href={`/product/${product.slug}`}
            className="group relative flex-shrink-0 w-[160px] md:w-[200px] snap-start"
          >
            <div className="relative aspect-square rounded-card overflow-hidden bg-cream">
              <Image
                src={product.images[0].src}
                alt={product.images[0].alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="200px"
              />
            </div>
            <p className="text-xs md:text-sm font-medium text-text-primary mt-2 line-clamp-2">
              {product.name.split(" - ")[0]}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
