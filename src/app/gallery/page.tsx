import { ComparisonSlider } from "@/components/ComparisonSlider";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { sample } from "@/data/clinic";
import { comparisons, gallery, hasDemoComparisons } from "@/data/gallery";
import { pageMetadata } from "@/lib/metadata";
import styles from "./gallery.module.css";

export const metadata = pageMetadata({
  title: "Gallery",
  description: "Look around the clinic and see treatments in progress, with a before-and-after comparison viewer.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero title="A look inside" text="Spaces, care and everyday skin. Select any photo to see it larger." crumbs={[{ label: "Gallery" }]}>
        {sample.photos && <p className="note">These are stock photos, to be replaced with the clinic&apos;s own.</p>}
      </PageHero>
      <section className="section">
        <div className="container"><GalleryGrid items={gallery} filters /></div>
      </section>
      <section className="section tint">
        <div className="container">
          <SectionHeading title="Compare before and after" text={`Drag the handle, or use the arrow keys.${hasDemoComparisons ? " This is a working demo of the viewer with a colour filter, not a treatment result." : ""}`} />
          <div className={styles.pairs}>{comparisons.map((c) => <ComparisonSlider key={c.id} item={c} />)}</div>
        </div>
      </section>
    </>
  );
}
