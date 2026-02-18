import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { StarRating } from "@/components/ui/StarRating";

export function BestSellersNewArrivals() {
  const bestSellers = products
    .filter((p) => p.rating >= 4.5)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const newArrivals = products.filter((p) => p.badges.includes("New"));
  const featuredNew = newArrivals[0] || products[0];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Best Sellers */}
        <div>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-text-primary">
              Best <span className="font-light italic">sellers</span>
            </h2>
            <p className="text-text-muted text-sm mt-1">
              Our most loved devices, chosen by customers for performance and value.
            </p>
          </div>

          <div className="space-y-4">
            {bestSellers.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="flex gap-4 bg-white rounded-card p-3 shadow-card hover:shadow-card-hover transition-shadow group"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 bg-cream rounded-lg overflow-hidden flex-shrink-0 relative">
                  <Image
                    src={product.images[0].src}
                    alt={product.images[0].alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                    sizes="96px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-text-primary truncate">
                    {product.name}
                  </h3>
                  <StarRating rating={product.rating} size="sm" className="mt-1" />
                  <div className="mt-1.5">
                    {product.discountPrice && (
                      <span className="text-text-muted line-through text-xs mr-1.5">
                        {formatPrice(product.price)}
                      </span>
                    )}
                    <span className="text-primary font-bold text-sm">
                      {formatPrice(product.discountPrice ?? product.price)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* New Arrival - Featured */}
        <div>
          <div className="bg-cream-dark rounded-card overflow-hidden h-full">
            <div className="relative aspect-[4/3]">
              <Image
                src={featuredNew.images[0].src}
                alt={featuredNew.images[0].alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-text-primary mb-1">
                New <span className="font-light italic">Arrival</span>
              </h2>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                {featuredNew.shortDescription}
              </p>
              <Link
                href={`/product/${featuredNew.slug}`}
                className="inline-flex items-center gap-2 bg-primary text-white text-sm font-medium px-5 py-2.5 rounded-button hover:bg-primary-light transition-colors"
              >
                Shop now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
