import Link from "next/link";
import type { ImageName } from "@/data/images";
import { categories, treatments, type TreatmentCategory } from "@/data/treatments";
import { Icon } from "../Icon";
import { Photo } from "../Photo";
import { SectionHeading } from "../SectionHeading";
import styles from "./TreatmentsSection.module.css";

const covers: Record<TreatmentCategory, ImageName> = {
  laser: "laser-chin",
  skin: "peel",
  injectables: "facial-exam",
  hair: "scalp-treatment",
  lesions: "skin-check",
};

/** One photo card per treatment category, with the text on the photo. */
export function TreatmentsSection() {
  return (
    <section className="section" aria-labelledby="treatments-title">
      <div className="container">
        <SectionHeading id="treatments-title" title="Treatments, explained before you book" text="See what each one involves, how to prepare and how long results last." />
        <ul className={styles.grid}>
          {categories.map((c) => (
            <li key={c.id} className={styles.card} data-reveal>
              <Photo name={covers[c.id]} alt="" sizes="(max-width: 699px) 92vw, 50vw" />
              <div>
                <h3><Link href={`/treatments#${c.id}`}>{c.name}</Link></h3>
                <p>{treatments.filter((t) => t.category === c.id).map((t) => t.name).join(", ")}</p>
              </div>
            </li>
          ))}
          <li className={styles.all} data-reveal>
            <h3><Link href="/treatments">See all {treatments.length} treatments</Link></h3>
            <span><Icon name="arrow" size={26} /></span>
          </li>
        </ul>
      </div>
    </section>
  );
}
