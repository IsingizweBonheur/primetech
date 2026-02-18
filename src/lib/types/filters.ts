export interface ShopFilters {
  search: string;
  brands: string[];
  categories: string[];
  priceRange: [number, number];
  ram: string[];
  ssd: string[];
  screenSize: string[];
  conditionGrade: string[];
  warranty: string[];
  inStockOnly: boolean;
  sortBy: "relevance" | "price-asc" | "price-desc" | "rating" | "newest" | "name";
}

export const defaultFilters: ShopFilters = {
  search: "",
  brands: [],
  categories: [],
  priceRange: [0, 10000],
  ram: [],
  ssd: [],
  screenSize: [],
  conditionGrade: [],
  warranty: [],
  inStockOnly: false,
  sortBy: "relevance",
};
