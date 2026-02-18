export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "cat-1",
    name: "Business Laptops",
    slug: "business-laptops",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    description: "Professional-grade laptops for work and productivity",
    productCount: 8,
  },
  {
    id: "cat-2",
    name: "Gaming Laptops",
    slug: "gaming-laptops",
    image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400&h=300&fit=crop",
    description: "High-performance laptops for gaming enthusiasts",
    productCount: 5,
  },
  {
    id: "cat-3",
    name: "Ultrabooks",
    slug: "ultrabooks",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
    description: "Thin and light laptops for mobile professionals",
    productCount: 6,
  },
  {
    id: "cat-4",
    name: "Accessories",
    slug: "accessories",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",
    description: "Chargers, bags, mice, keyboards and more",
    productCount: 12,
  },
  {
    id: "cat-5",
    name: "Desktops",
    slug: "desktops",
    image: "https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=400&h=300&fit=crop",
    description: "Desktop computers and workstations",
    productCount: 4,
  },
  {
    id: "cat-6",
    name: "Networking",
    slug: "networking",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
    description: "Routers, switches and networking equipment",
    productCount: 3,
  },
];
