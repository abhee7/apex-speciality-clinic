import { ContactStrip } from "@/components/ContactStrip";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { BlogSection } from "@/components/home/BlogSection";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { ContactSection, LocationSection } from "@/components/home/ContactSection";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { PhotoBand } from "@/components/home/PhotoBand";
import { ProcessSection } from "@/components/home/ProcessSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { TreatmentsSection } from "@/components/home/TreatmentsSection";
import { WhySection } from "@/components/home/WhySection";
import { clinic } from "@/data/clinic";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: `${clinic.name} | ${clinic.descriptor} in ${clinic.area}`,
  description: clinic.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ContactStrip />
      <AboutSection />
      <TreatmentsSection />
      <PhotoBand />
      <WhySection />
      <ProcessSection />
      <DoctorsSection />
      <ComparisonSection />
      <TestimonialsSection />
      <BlogSection />
      <FaqSection />
      <ContactSection />
      <LocationSection />
    </>
  );
}
