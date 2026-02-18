"use client";
import { createContext, useContext, useState, useMemo, type ReactNode } from "react";
import type { Product } from "@/lib/types/product";
import { products } from "@/lib/data/products";

interface SearchContextType {
  query: string;
  setQuery: (q: string) => void;
  results: Product[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const searchTerm = query.toLowerCase().trim();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(searchTerm) ||
          p.brand.toLowerCase().includes(searchTerm) ||
          p.category.toLowerCase().includes(searchTerm) ||
          p.shortDescription.toLowerCase().includes(searchTerm)
      )
      .slice(0, 5);
  }, [query]);

  return (
    <SearchContext.Provider value={{ query, setQuery, results, isOpen, setIsOpen }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
}
