"use client";
import { useEffect } from "react";
import { FilterSidebar } from "./FilterSidebar";
import type { ShopFilters } from "@/lib/types/filters";

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: ShopFilters;
  onChange: (filters: ShopFilters) => void;
  productCount: number;
}

export function FilterDrawer({ isOpen, onClose, filters, onChange, productCount }: FilterDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-2xl max-h-[85vh] flex flex-col transform transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        {/* Handle */}
        <div className="flex items-center justify-center py-3">
          <div className="w-10 h-1 bg-border rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 pb-3 border-b border-border">
          <h2 className="text-lg font-bold">Filters</h2>
          <button
            onClick={onClose}
            className="p-1 text-text-muted hover:text-text-primary"
            aria-label="Close filters"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <FilterSidebar
            filters={filters}
            onChange={onChange}
            productCount={productCount}
          />
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-border flex gap-3">
          <button
            onClick={() => {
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
            }}
            className="flex-1 py-2.5 text-sm font-medium text-text-secondary border border-border rounded-button hover:bg-cream transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm font-medium text-white bg-primary rounded-button hover:bg-primary-light transition-colors"
          >
            Show {productCount} results
          </button>
        </div>
      </div>
    </>
  );
}
