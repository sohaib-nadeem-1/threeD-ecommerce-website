import { BestSellers } from "@/components/home/BestSellers";
import { BrandMoment } from "@/components/home/BrandMoment";
import { Collections } from "@/components/home/Collections";
import { Hero } from "@/components/home/Hero";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { Showcase } from "@/components/home/Showcase";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductCarousel />
      <Collections />
      <BestSellers />
      <Showcase />
      <BrandMoment />
    </>
  );
}
