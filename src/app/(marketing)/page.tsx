import { BookingCard } from "@/components/booking/BookingCard";
import { AboutSection } from "@/components/sections/AboutSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaqSection } from "@/components/sections/FaqSection";
import { Hero } from "@/components/sections/Hero";
import { PricingSection } from "@/components/sections/PricingSection";
// import { ProcessSection } from "@/components/sections/ProcessSection";
import { RequirementsSection } from "@/components/sections/RequirementsSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { VehicleSelector } from "@/components/sections/VehicleSelector";
import { getReviews } from "@/lib/reviews";
import { buildJsonLdGraph } from "@/lib/seo";

export default async function HomePage() {
  const reviews = await getReviews();
  const jsonLd = buildJsonLdGraph();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <BookingCard />
      <StatsStrip />
      <VehicleSelector />
      <ServicesSection />
      <PricingSection />
      {/* <ProcessSection /> */}
      <RequirementsSection />
      <AboutSection />
      <ReviewsSection reviews={reviews} />
      <FaqSection />
      <ServiceAreas />
      <CtaBanner />
    </>
  );
}
