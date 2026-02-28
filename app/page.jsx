import { HomeHero } from "@/components/sections/HomeHero";
import { Highlights } from "@/components/sections/Highlights";
import { HomeStats } from "@/components/sections/HomeStats";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { TestimonialsPreview } from "@/components/sections/TestimonialsPreview";
import { ConversionBand } from "@/components/sections/ConversionBand";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Highlights />
      <HomeStats />
      <FeaturedServices />
      <TestimonialsPreview />
      <ConversionBand />
    </>
  );
}
