"use client";
import { useState } from "react";
import Image from "next/image";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import type { Product } from "@/lib/types/product";

export default function ComparePage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedProducts = selectedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[];

  const searchResults = searchQuery.trim()
    ? products.filter(
        (p) =>
          !selectedIds.includes(p.id) &&
          (p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const addProduct = (id: string) => {
    if (selectedIds.length < 4 && !selectedIds.includes(id)) {
      setSelectedIds([...selectedIds, id]);
      setSearchQuery("");
    }
  };

  const removeProduct = (id: string) => {
    setSelectedIds(selectedIds.filter((sid) => sid !== id));
  };

  const specRows = [
    { label: "Price", getValue: (p: Product) => formatPrice(p.discountPrice ?? p.price) },
    { label: "Processor", getValue: (p: Product) => p.specs.cpu },
    { label: "RAM", getValue: (p: Product) => p.specs.ram },
    { label: "Storage", getValue: (p: Product) => p.specs.ssd },
    { label: "Display", getValue: (p: Product) => p.specs.screen },
    { label: "OS", getValue: (p: Product) => p.specs.os },
    { label: "Battery", getValue: (p: Product) => p.specs.battery },
    { label: "Condition", getValue: (p: Product) => p.conditionGrade === "New" ? "Brand New" : `Grade ${p.conditionGrade}` },
    { label: "Warranty", getValue: (p: Product) => `${p.warrantyMonths} months` },
    { label: "Rating", getValue: (p: Product) => `${p.rating}/5 (${p.reviewCount} reviews)` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Compare" }]} />

      <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-2">Compare Laptops</h1>
      <p className="text-text-muted mb-8">
        Select up to 4 products to compare side by side.
      </p>

      {/* Product Selector */}
      <div className="relative max-w-md mb-8">
        <input
          type="text"
          placeholder="Search for a product to add..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 border border-border rounded-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
        {searchResults.length > 0 && (
          <div className="absolute top-full mt-1 w-full bg-white rounded-card shadow-card-hover z-20 max-h-60 overflow-y-auto">
            {searchResults.slice(0, 6).map((product) => (
              <button
                key={product.id}
                onClick={() => addProduct(product.id)}
                className="flex items-center gap-3 w-full p-3 hover:bg-cream transition-colors text-left"
              >
                <div className="w-10 h-10 bg-cream rounded overflow-hidden relative flex-shrink-0">
                  <Image
                    src={product.images[0].src}
                    alt={product.images[0].alt}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{product.name}</p>
                  <p className="text-xs text-primary font-bold">
                    {formatPrice(product.discountPrice ?? product.price)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {selectedProducts.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-card shadow-card">
          <svg className="w-16 h-16 text-text-muted mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-lg font-medium text-text-primary mb-2">No products selected</h3>
          <p className="text-text-muted text-sm">
            Search and select products above to start comparing.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            {/* Product Images & Names */}
            <thead>
              <tr>
                <th className="w-40 p-3 text-left text-sm font-medium text-text-muted">Product</th>
                {selectedProducts.map((product) => (
                  <th key={product.id} className="p-3 min-w-[200px]">
                    <div className="bg-white rounded-card shadow-card p-4">
                      <button
                        onClick={() => removeProduct(product.id)}
                        className="float-right text-text-muted hover:text-error text-xs"
                      >
                        Remove
                      </button>
                      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-cream mb-3">
                        <Image
                          src={product.images[0].src}
                          alt={product.images[0].alt}
                          fill
                          className="object-cover"
                          sizes="200px"
                        />
                      </div>
                      <h3 className="text-sm font-medium text-text-primary line-clamp-2">
                        {product.name}
                      </h3>
                      <StarRating rating={product.rating} size="sm" className="mt-1" />
                      <p className="text-primary font-bold mt-2">
                        {formatPrice(product.discountPrice ?? product.price)}
                      </p>
                    </div>
                  </th>
                ))}
                {selectedProducts.length < 4 && (
                  <th className="p-3 min-w-[200px]">
                    <div className="border-2 border-dashed border-border rounded-card p-8 text-center">
                      <p className="text-sm text-text-muted">
                        Add product to compare
                      </p>
                    </div>
                  </th>
                )}
              </tr>
            </thead>

            {/* Spec Rows */}
            <tbody>
              {specRows.map((row, index) => (
                <tr key={row.label} className={index % 2 === 0 ? "bg-cream/50" : ""}>
                  <td className="p-3 text-sm font-medium text-text-muted">{row.label}</td>
                  {selectedProducts.map((product) => (
                    <td key={product.id} className="p-3 text-sm text-text-primary text-center">
                      {row.getValue(product)}
                    </td>
                  ))}
                  {selectedProducts.length < 4 && <td className="p-3" />}
                </tr>
              ))}

              {/* Add to Cart Row */}
              <tr>
                <td className="p-3" />
                {selectedProducts.map((product) => (
                  <td key={product.id} className="p-3 text-center">
                    <Button variant="primary" size="sm" href={`/product/${product.slug}`}>
                      View Details
                    </Button>
                  </td>
                ))}
                {selectedProducts.length < 4 && <td className="p-3" />}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
