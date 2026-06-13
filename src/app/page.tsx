import { Hero } from "@/components/sections/Hero";
import { BannerCarousel } from "@/components/sections/BannerCarousel";
import { TrustBar } from "@/components/sections/TrustBar";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { HealthSolutions } from "@/components/sections/HealthSolutions";
import { ProductHighlights } from "@/components/sections/ProductHighlights";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function HomePage() {
  return (
    <>
      <BannerCarousel />
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <WhyChooseUs />
      <HealthSolutions />
      <ProductHighlights />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
