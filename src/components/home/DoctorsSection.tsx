import { doctors } from "@/data/doctors";
import { ButtonLink } from "../ButtonLink";
import { Photo } from "../Photo";
import styles from "./DoctorsSection.module.css";

export function DoctorsSection() {
  return (
    <section className={`container ${styles.list}`} aria-label={doctors.length > 1 ? "Our doctors" : "Our doctor"}>
      {doctors.map((d) => (
        <article key={d.id} className={styles.panel}>
          <Photo name={d.photo} alt={d.photoAlt} sizes="(max-width: 859px) 92vw, 42vw" />
          <div className={styles.copy} data-reveal>
            {/* The non-breaking space keeps "Dr." with the first name. */}
            <h2>Meet {d.name.replace("Dr. ", "Dr.\u00a0")}</h2>
            <p className={styles.focus}>{d.focus}</p>
            {d.qualifications && <p>{d.qualifications}</p>}
            <p className="lead">{d.bio}</p>
            <div className={styles.actions}>
              <ButtonLink href="/appointment">Request an appointment</ButtonLink>
              <ButtonLink href="/doctors" variant="outline" arrow={false}>View profile</ButtonLink>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
