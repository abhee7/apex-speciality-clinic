import type { Doctor } from "@/data/doctors";
import { ButtonLink } from "./ButtonLink";
import { Photo } from "./Photo";
import styles from "./DoctorCard.module.css";

/** Doctor page profile: a photo panel, plus any confirmed details. */
export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const facts = [
    { label: "Qualifications", value: doctor.qualifications },
    { label: "Registration", value: doctor.registration },
    { label: "Languages", value: doctor.languages },
  ].filter((f) => f.value);

  return (
    <article className={styles.profile} id={doctor.id}>
      <Photo name={doctor.photo} alt={doctor.photoAlt} sizes="(max-width: 859px) 92vw, 42vw" />
      <div className={styles.copy} data-reveal>
        {/* The non-breaking space keeps "Dr." with the first name. */}
        <h2>{doctor.name.replace("Dr. ", "Dr.\u00a0")}</h2>
        <p className={styles.focus}>{doctor.focus}</p>
        <p className="lead">{doctor.bio}</p>
        {(facts.length > 0 || doctor.interests.length > 0) && (
          <dl className={styles.facts}>
            {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            {doctor.interests.length > 0 && (
              <div>
                <dt>Interests</dt>
                <dd><ul className={styles.tags}>{doctor.interests.map((i) => <li key={i} className="tag">{i}</li>)}</ul></dd>
              </div>
            )}
          </dl>
        )}
        <div className={styles.actions}><ButtonLink href="/appointment">Request an appointment</ButtonLink></div>
      </div>
    </article>
  );
}
