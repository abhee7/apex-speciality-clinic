import { comparisons, hasDemoComparisons } from "@/data/gallery";
import { ButtonLink } from "../ButtonLink";
import { ComparisonSlider } from "../ComparisonSlider";
import { SectionHeading } from "../SectionHeading";
import styles from "./home.module.css";

export function ComparisonSection() {
  return (
    <section className="section tint" aria-labelledby="compare-title">
      <div className="container">
        <SectionHeading id="compare-title" title="Before and after" text={`Drag the handle to compare.${hasDemoComparisons ? " These are demonstration images with a colour filter, not patient results." : ""}`} action={<ButtonLink href="/gallery" variant="outline">Open the gallery</ButtonLink>} />
        <div className={styles.two}>
          {comparisons.map((c) => <ComparisonSlider key={c.id} item={c} />)}
        </div>
      </div>
    </section>
  );
}
