export type ConditionGrade = "A" | "B" | "C" | "New";
export type BadgeType = "Promotion" | "New" | "Bestseller" | "Customer Favorite";

export interface ProductSpecs {
  cpu: string;
  ram: string;
  ssd: string;
  screen: string;
  os: string;
  battery: string;
}

export interface TestedChecklist {
  battery: boolean;
  keyboard: boolean;
  screen: boolean;
  ports: boolean;
  speakers: boolean;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  discountPrice?: number;
  images: ProductImage[];
  category: string;
  brand: string;
  conditionGrade: ConditionGrade;
  warrantyMonths: number;
  stockQty: number;
  specs: ProductSpecs;
  tested: TestedChecklist;
  badges: BadgeType[];
  rating: number;
  reviewCount: number;
  colorVariants?: string[];
  description: string;
  shortDescription: string;
}
