"use client";
import type { ShopFilters } from "@/lib/types/filters";

interface ActiveFiltersProps {
  filters: ShopFilters;
  onChange: (filters: ShopFilters) => void;
}

interface FilterTag {
  label: string;
  onRemove: () => void;
}

export function ActiveFilters({ filters, onChange }: ActiveFiltersProps) {
  const tags: FilterTag[] = [];

  filters.brands.forEach((brand) =>
    tags.push({
      label: brand,
      onRemove: () =>
        onChange({ ...filters, brands: filters.brands.filter((b) => b !== brand) }),
    })
  );

  filters.ram.forEach((ram) =>
    tags.push({
      label: `RAM: ${ram}`,
      onRemove: () =>
        onChange({ ...filters, ram: filters.ram.filter((r) => r !== ram) }),
    })
  );

  filters.ssd.forEach((ssd) =>
    tags.push({
      label: `Storage: ${ssd}`,
      onRemove: () =>
        onChange({ ...filters, ssd: filters.ssd.filter((s) => s !== ssd) }),
    })
  );

  filters.screenSize.forEach((size) =>
    tags.push({
      label: `Screen: ${size}`,
      onRemove: () =>
        onChange({
          ...filters,
          screenSize: filters.screenSize.filter((s) => s !== size),
        }),
    })
  );

  filters.conditionGrade.forEach((grade) =>
    tags.push({
      label: grade === "New" ? "Brand New" : `Grade ${grade}`,
      onRemove: () =>
        onChange({
          ...filters,
          conditionGrade: filters.conditionGrade.filter((g) => g !== grade),
        }),
    })
  );

  filters.warranty.forEach((w) =>
    tags.push({
      label: `${w}mo warranty`,
      onRemove: () =>
        onChange({
          ...filters,
          warranty: filters.warranty.filter((ww) => ww !== w),
        }),
    })
  );

  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 10000) {
    tags.push({
      label: `$${filters.priceRange[0]} - $${filters.priceRange[1]}`,
      onRemove: () =>
        onChange({ ...filters, priceRange: [0, 10000] }),
    });
  }

  if (filters.inStockOnly) {
    tags.push({
      label: "In stock only",
      onRemove: () => onChange({ ...filters, inStockOnly: false }),
    });
  }

  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tags.map((tag, index) => (
        <span
          key={`${tag.label}-${index}`}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
        >
          {tag.label}
          <button
            onClick={tag.onRemove}
            className="hover:text-primary-dark transition-colors"
            aria-label={`Remove ${tag.label} filter`}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </span>
      ))}
    </div>
  );
}
