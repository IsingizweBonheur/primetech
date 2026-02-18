"use client";
import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/lib/data/products";
import { defaultFilters, type ShopFilters } from "@/lib/types/filters";
import type { Product } from "@/lib/types/product";
import { useDebounce } from "@/hooks/useDebounce";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { FilterSidebar } from "@/components/shop/FilterSidebar";
import { FilterDrawer } from "@/components/shop/FilterDrawer";
import { SortDropdown } from "@/components/shop/SortDropdown";
import { ActiveFilters } from "@/components/shop/ActiveFilters";
import { Pagination } from "@/components/ui/Pagination";

const PAGE_SIZE = 12;

function matchesSearch(product: Product, search: string): boolean {
  if (!search) return true;
  const term = search.toLowerCase();
  return (
    product.name.toLowerCase().includes(term) ||
    product.brand.toLowerCase().includes(term) ||
    product.category.toLowerCase().includes(term) ||
    product.shortDescription.toLowerCase().includes(term)
  );
}

function matchesArrayFilter(value: string, filter: string[]): boolean {
  if (filter.length === 0) return true;
  return filter.some((f) => value.toLowerCase().includes(f.toLowerCase()));
}

function matchesPrice(product: Product, range: [number, number]): boolean {
  const price = product.discountPrice ?? product.price;
  return price >= range[0] && price <= range[1];
}

function sortProducts(products: Product[], sortBy: string): Product[] {
  const sorted = [...products];
  switch (sortBy) {
    case "price-asc":
      return sorted.sort(
        (a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price)
      );
    case "price-desc":
      return sorted.sort(
        (a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price)
      );
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    case "name":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "newest":
      return sorted.sort((a, b) => {
        const aNew = a.conditionGrade === "New" ? 1 : 0;
        const bNew = b.conditionGrade === "New" ? 1 : 0;
        return bNew - aNew;
      });
    default:
      return sorted;
  }
}

function ShopContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "";

  const [filters, setFilters] = useState<ShopFilters>({
    ...defaultFilters,
    search: initialSearch,
    categories: initialCategory ? [initialCategory] : [],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const debouncedSearch = useDebounce(filters.search, 300);

  const filteredProducts = useMemo(() => {
    let result = products;

    // Search
    result = result.filter((p) => matchesSearch(p, debouncedSearch));

    // Category
    if (filters.categories.length > 0) {
      result = result.filter((p) =>
        filters.categories.some((c) => p.category.toLowerCase().includes(c.toLowerCase()))
      );
    }

    // Brand
    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
    }

    // Price
    result = result.filter((p) => matchesPrice(p, filters.priceRange));

    // RAM
    if (filters.ram.length > 0) {
      result = result.filter((p) =>
        matchesArrayFilter(p.specs.ram, filters.ram)
      );
    }

    // SSD
    if (filters.ssd.length > 0) {
      result = result.filter((p) =>
        matchesArrayFilter(p.specs.ssd, filters.ssd)
      );
    }

    // Screen size
    if (filters.screenSize.length > 0) {
      result = result.filter((p) =>
        filters.screenSize.some((size) => p.specs.screen.includes(size.replace('"', "")))
      );
    }

    // Condition
    if (filters.conditionGrade.length > 0) {
      result = result.filter((p) =>
        filters.conditionGrade.includes(p.conditionGrade)
      );
    }

    // Warranty
    if (filters.warranty.length > 0) {
      result = result.filter((p) =>
        filters.warranty.includes(String(p.warrantyMonths))
      );
    }

    // In stock
    if (filters.inStockOnly) {
      result = result.filter((p) => p.stockQty > 0);
    }

    // Sort
    result = sortProducts(result, filters.sortBy);

    return result;
  }, [debouncedSearch, filters]);

  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleFiltersChange = (newFilters: ShopFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-8">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      />

      {/* Search Bar (full width on shop page) */}
      <div className="mb-6">
        <div className="relative max-w-xl">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search laptops, accessories..."
            value={filters.search}
            onChange={(e) =>
              handleFiltersChange({ ...filters, search: e.target.value })
            }
            className="w-full pl-10 pr-4 py-3 bg-white border border-border rounded-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-64 flex-shrink-0">
          <FilterSidebar
            filters={filters}
            onChange={handleFiltersChange}
            productCount={filteredProducts.length}
          />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-text-muted">
              <span className="font-medium text-text-primary">
                {filteredProducts.length}
              </span>{" "}
              products found
            </p>
            <div className="flex items-center gap-3">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setFilterDrawerOpen(true)}
                className="md:hidden flex items-center gap-2 px-3 py-2 border border-border rounded-button text-sm text-text-secondary hover:border-primary transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                  />
                </svg>
                Filters
              </button>

              <SortDropdown
                value={filters.sortBy}
                onChange={(sortBy) =>
                  handleFiltersChange({ ...filters, sortBy: sortBy as ShopFilters["sortBy"] })
                }
              />
            </div>
          </div>

          <ActiveFilters filters={filters} onChange={handleFiltersChange} />

          <ProductGrid products={paginatedProducts} columns={3} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <FilterDrawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        filters={filters}
        onChange={handleFiltersChange}
        productCount={filteredProducts.length}
      />
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopSkeleton />}>
      <ShopContent />
    </Suspense>
  );
}

function ShopSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-8">
      <div className="animate-pulse">
        <div className="h-4 w-32 bg-cream-dark rounded mb-6" />
        <div className="h-12 w-full max-w-xl bg-cream-dark rounded-card mb-6" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="bg-white rounded-card shadow-card overflow-hidden">
              <div className="aspect-square bg-cream-dark" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-cream-dark rounded w-3/4" />
                <div className="h-4 bg-cream-dark rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
