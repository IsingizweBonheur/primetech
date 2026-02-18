"use client";
import type { ShopFilters } from "@/lib/types/filters";

interface FilterSidebarProps {
  filters: ShopFilters;
  onChange: (filters: ShopFilters) => void;
  productCount: number;
}

const brands = ["HP", "Lenovo", "Dell", "Apple", "ASUS", "Acer", "MSI"];
const ramOptions = ["4GB", "8GB", "16GB", "32GB"];
const ssdOptions = ["64GB", "128GB", "256GB", "512GB", "1TB"];
const screenOptions = ["13\"", "14\"", "15.6\"", "17\""];
const conditionOptions = ["New", "A", "B", "C"];
const warrantyOptions = ["3", "6", "12"];

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <details open className="border-b border-border pb-4 mb-4 group">
      <summary className="font-medium text-sm text-text-primary cursor-pointer flex items-center justify-between list-none">
        {title}
        <svg
          className="w-4 h-4 text-text-muted group-open:rotate-180 transition-transform"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="mt-3 space-y-2">{children}</div>
    </details>
  );
}

function CheckboxItem({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-sm cursor-pointer group/checkbox">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-border text-primary focus:ring-primary/20"
      />
      <span className="text-text-secondary group-hover/checkbox:text-text-primary transition-colors">
        {label}
      </span>
    </label>
  );
}

export function FilterSidebar({ filters, onChange, productCount }: FilterSidebarProps) {
  const toggleArrayFilter = (
    key: keyof Pick<ShopFilters, "brands" | "categories" | "ram" | "ssd" | "screenSize" | "conditionGrade" | "warranty">,
    value: string,
    checked: boolean
  ) => {
    const current = filters[key];
    const updated = checked
      ? [...current, value]
      : current.filter((v) => v !== value);
    onChange({ ...filters, [key]: updated });
  };

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.ram.length > 0 ||
    filters.ssd.length > 0 ||
    filters.screenSize.length > 0 ||
    filters.conditionGrade.length > 0 ||
    filters.warranty.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 10000;

  const clearAllFilters = () => {
    onChange({
      ...filters,
      brands: [],
      categories: [],
      priceRange: [0, 10000],
      ram: [],
      ssd: [],
      screenSize: [],
      conditionGrade: [],
      warranty: [],
      inStockOnly: false,
    });
  };

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-text-primary">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="text-xs text-primary font-medium hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <p className="text-sm text-text-muted mb-6">{productCount} products</p>

      {/* Brand */}
      <FilterGroup title="Brand">
        {brands.map((brand) => (
          <CheckboxItem
            key={brand}
            label={brand}
            checked={filters.brands.includes(brand)}
            onChange={(checked) => toggleArrayFilter("brands", brand, checked)}
          />
        ))}
      </FilterGroup>

      {/* Price Range */}
      <FilterGroup title="Price Range">
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.priceRange[0] || ""}
            onChange={(e) =>
              onChange({
                ...filters,
                priceRange: [Number(e.target.value) || 0, filters.priceRange[1]],
              })
            }
            className="w-full px-3 py-1.5 border border-border rounded-md text-sm bg-white"
          />
          <span className="text-text-muted">–</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.priceRange[1] === 10000 ? "" : filters.priceRange[1]}
            onChange={(e) =>
              onChange({
                ...filters,
                priceRange: [filters.priceRange[0], Number(e.target.value) || 10000],
              })
            }
            className="w-full px-3 py-1.5 border border-border rounded-md text-sm bg-white"
          />
        </div>
      </FilterGroup>

      {/* RAM */}
      <FilterGroup title="RAM">
        {ramOptions.map((ram) => (
          <CheckboxItem
            key={ram}
            label={ram}
            checked={filters.ram.includes(ram)}
            onChange={(checked) => toggleArrayFilter("ram", ram, checked)}
          />
        ))}
      </FilterGroup>

      {/* Storage */}
      <FilterGroup title="Storage">
        {ssdOptions.map((ssd) => (
          <CheckboxItem
            key={ssd}
            label={ssd}
            checked={filters.ssd.includes(ssd)}
            onChange={(checked) => toggleArrayFilter("ssd", ssd, checked)}
          />
        ))}
      </FilterGroup>

      {/* Screen Size */}
      <FilterGroup title="Screen Size">
        {screenOptions.map((size) => (
          <CheckboxItem
            key={size}
            label={size}
            checked={filters.screenSize.includes(size)}
            onChange={(checked) => toggleArrayFilter("screenSize", size, checked)}
          />
        ))}
      </FilterGroup>

      {/* Condition */}
      <FilterGroup title="Condition">
        {conditionOptions.map((grade) => (
          <CheckboxItem
            key={grade}
            label={grade === "New" ? "Brand New" : `Grade ${grade}`}
            checked={filters.conditionGrade.includes(grade)}
            onChange={(checked) => toggleArrayFilter("conditionGrade", grade, checked)}
          />
        ))}
      </FilterGroup>

      {/* Warranty */}
      <FilterGroup title="Warranty">
        {warrantyOptions.map((months) => (
          <CheckboxItem
            key={months}
            label={`${months} months`}
            checked={filters.warranty.includes(months)}
            onChange={(checked) => toggleArrayFilter("warranty", months, checked)}
          />
        ))}
      </FilterGroup>

      {/* In Stock Only */}
      <div className="pt-2">
        <CheckboxItem
          label="In stock only"
          checked={filters.inStockOnly}
          onChange={(checked) => onChange({ ...filters, inStockOnly: checked })}
        />
      </div>
    </aside>
  );
}
