import Link from "next/link";
import { featuredTreatments, treatments } from "@/data/treatments";
import { Icon } from "../Icon";
import { SectionHeading } from "../SectionHeading";
import { TreatmentCard } from "../TreatmentCard";
import styles from "./TreatmentsSection.module.css";

export function TreatmentsSection() {
  return (
    <section className="section tint" aria-labelledby="treatments-title">
      <div className="container">
        <SectionHeading id="treatments-title" title="What can we help with?" text="See what each treatment involves, how to prepare and how long results last." />
        <ul className={styles.grid}>
          {featuredTreatments.map((t) => <li key={t.slug}><TreatmentCard treatment={t} /></li>)}
          <li>
            <Link href="/treatments" className={styles.all}>
              <span>Browse all {treatments.length} treatments</span>
              <span className={styles.disc}><Icon name="arrow" size={24} /></span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
