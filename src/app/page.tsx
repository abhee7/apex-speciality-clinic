import { BlogSection } from "@/components/home/BlogSection";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { ConcernFinder } from "@/components/home/ConcernFinder";
import { ContactSection, LocationSection } from "@/components/home/ContactSection";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { HomeHero } from "@/components/home/HomeHero";
import { PhotoBand } from "@/components/home/PhotoBand";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TreatmentsSection } from "@/components/home/TreatmentsSection";
import { WhySection } from "@/components/home/WhySection";
import { clinic } from "@/data/clinic";
import { concerns } from "@/data/concerns";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${clinic.name} | ${clinic.descriptor} in ${clinic.area}`,
  description: clinic.description,
  path: "/",
});

export default function HomePage() {
  return (
    // data-look switches on the new design tokens in globals.css.
    <div data-look="next">
      <HomeHero />
      <ConcernFinder concerns={concerns} />
      <TreatmentsSection />
      <DoctorsSection />
      <WhySection />
      <ProcessSection />
      <TestimonialsSection />
      <ComparisonSection />
      <PhotoBand />
      <FaqSection />
      <BlogSection />
      <LocationSection />
      <ContactSection />
    </div>
  );
}
