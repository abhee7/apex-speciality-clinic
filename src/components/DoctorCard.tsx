import type { Doctor } from "@/data/doctors";
import { ButtonLink } from "./ButtonLink";
import { Photo } from "./Photo";
import styles from "./DoctorCard.module.css";

type DoctorCardProps = {
  doctor: Doctor;
  /** Doctor page version: wider photo, plus any confirmed details. */
  detailed?: boolean;
};

export function DoctorCard({ doctor, detailed = false }: DoctorCardProps) {
  const facts = [
    { label: "Qualifications", value: doctor.qualifications },
    { label: "Registration", value: doctor.registration },
    { label: "Languages", value: doctor.languages },
  ].filter((f) => f.value);

  // Keeps "Dr." on the same line as the first name.
  const name = doctor.name.replace("Dr. ", "Dr.\u00a0");

  return (
    <article className={styles.profile} id={detailed ? doctor.id : undefined}>
      <div className={styles.frame} data-reveal>
        <Photo
          name={detailed ? doctor.photo : doctor.portrait}
          alt={detailed ? doctor.photoAlt : `Portrait of ${doctor.name}`}
          sizes="(max-width: 800px) 90vw, 500px"
          className={styles.photo}
        />
      </div>
      <div data-reveal>
        <h2>{detailed ? name : `Meet ${name}`}</h2>
        <p className={styles.focus}>{doctor.focus}</p>
        <p className={styles.bio}>{doctor.bio}</p>
        {detailed && (facts.length > 0 || doctor.interests.length > 0) && (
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
        <div className={styles.actions}>
          <ButtonLink href="/appointment">Request an appointment</ButtonLink>
          {!detailed && <ButtonLink href="/doctors" variant="outline" arrow={false}>View profile</ButtonLink>}
        </div>
      </div>
    </article>
  );
}
