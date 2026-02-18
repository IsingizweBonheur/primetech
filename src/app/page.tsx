import { Hero } from "@/components/home/Hero";
import { FeaturedCategories } from "@/components/home/FeaturedCategories";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { TrustStrip } from "@/components/home/TrustStrip";
import { BestSellersNewArrivals } from "@/components/home/BestSellersNewArrivals";
import { Gallery } from "@/components/home/Gallery";
import { Testimonials } from "@/components/home/Testimonials";
import { CommitmentBanner } from "@/components/home/CommitmentBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <FeaturedProducts />
      <TrustStrip />
      <BestSellersNewArrivals />
      <Gallery />
      <Testimonials />
      <CommitmentBanner />
    </>
  );
}
