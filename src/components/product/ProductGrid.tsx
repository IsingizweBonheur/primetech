import { cn } from "@/lib/utils/cn";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import type { Product } from "@/lib/types/product";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  showSkeleton?: boolean;
  skeletonCount?: number;
}

const columnStyles = {
  2: "grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
};

export function ProductGrid({
  products,
  columns = 4,
  showSkeleton = false,
  skeletonCount = 8,
}: ProductGridProps) {
  if (showSkeleton) {
    return (
      <div className={cn("grid gap-4 md:gap-6", columnStyles[columns])}>
        {Array.from({ length: skeletonCount }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <svg
          className="w-16 h-16 text-text-muted mx-auto mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <h3 className="text-lg font-medium text-text-primary mb-1">No products found</h3>
        <p className="text-text-muted text-sm">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className={cn("grid gap-4 md:gap-6", columnStyles[columns])}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
