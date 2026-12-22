import Link from "next/link";
import type { Treatment } from "@/data/treatments";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import styles from "./TreatmentCard.module.css";

export function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <article className={`card ${styles.card}`} data-reveal>
      <div className={styles.media}>
        <Photo name={treatment.image} alt="" sizes="(max-width: 700px) 100vw, 400px" />
      </div>
      <div className={styles.body}>
        <h3>
          <Link href={`/treatments/${treatment.slug}`} className={styles.link}>{treatment.name}</Link>
        </h3>
        <p>{treatment.short}</p>
        <div className={styles.foot}>
          <span className={styles.status}>{treatment.status === "placeholder" ? "Availability to be confirmed" : "Read more"}</span>
          <span className={styles.disc}><Icon name="arrow" size={18} /></span>
        </div>
      </div>
    </article>
  );
}
