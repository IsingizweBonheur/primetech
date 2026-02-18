import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ImageGallery } from "@/components/product/ImageGallery";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { ConditionBadge } from "@/components/product/ConditionBadge";
import { AddToCartSection } from "@/components/product/AddToCartSection";
import { SpecsTable } from "@/components/product/SpecsTable";
import { TestedChecklist } from "@/components/product/TestedChecklist";
import { ProductGrid } from "@/components/product/ProductGrid";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [product.images[0].src],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.name },
        ]}
      />

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left: Image Gallery */}
        <ImageGallery images={product.images} />

        {/* Right: Product Info */}
        <div>
          {/* Badges */}
          {product.badges.length > 0 && (
            <div className="flex gap-2 mb-3">
              {product.badges.map((badge) => (
                <Badge key={badge} type={badge} />
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary leading-tight">
            {product.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mt-3">
            <StarRating rating={product.rating} showValue />
            <span className="text-text-muted text-sm">
              ({product.reviewCount} reviews)
            </span>
          </div>

          {/* Condition */}
          <ConditionBadge grade={product.conditionGrade} />

          {/* Price */}
          <div className="mt-5">
            {product.discountPrice && (
              <span className="text-text-muted line-through text-lg mr-3">
                {formatPrice(product.price)}
              </span>
            )}
            <span className="text-3xl md:text-4xl font-bold text-primary">
              {formatPrice(product.discountPrice ?? product.price)}
            </span>
            {product.discountPrice && (
              <span className="ml-3 text-sm font-medium text-success">
                Save {formatPrice(product.price - product.discountPrice)}
              </span>
            )}
          </div>

          {/* Description */}
          <p className="text-text-secondary mt-4 leading-relaxed text-sm md:text-base">
            {product.description}
          </p>

          {/* Quick Specs */}
          <div className="grid grid-cols-3 gap-3 mt-6 p-4 bg-cream rounded-card">
            <div className="text-center">
              <p className="text-xs text-text-muted">Processor</p>
              <p className="text-xs font-medium text-text-primary mt-0.5">{product.specs.cpu}</p>
            </div>
            <div className="text-center border-x border-border">
              <p className="text-xs text-text-muted">RAM</p>
              <p className="text-xs font-medium text-text-primary mt-0.5">{product.specs.ram}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-text-muted">Storage</p>
              <p className="text-xs font-medium text-text-primary mt-0.5">{product.specs.ssd}</p>
            </div>
          </div>

          {/* Add to Cart */}
          <AddToCartSection product={product} />
        </div>
      </div>

      {/* Specs & Tested */}
      <SpecsTable specs={product.specs} />
      <TestedChecklist tested={product.tested} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-text-primary mb-6">You May Also Like</h2>
          <ProductGrid products={relatedProducts} columns={4} />
        </section>
      )}

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            image: product.images[0].src,
            description: product.shortDescription,
            brand: { "@type": "Brand", name: product.brand },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: product.rating,
              reviewCount: product.reviewCount,
            },
            offers: {
              "@type": "Offer",
              price: product.discountPrice ?? product.price,
              priceCurrency: "USD",
              availability:
                product.stockQty > 0
                  ? "https://schema.org/InStock"
                  : "https://schema.org/OutOfStock",
              itemCondition:
                product.conditionGrade === "New"
                  ? "https://schema.org/NewCondition"
                  : "https://schema.org/RefurbishedCondition",
            },
          }),
        }}
      />
    </div>
  );
}
