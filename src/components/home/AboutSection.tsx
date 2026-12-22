import { ButtonLink } from "../ButtonLink";
import { Icon } from "../Icon";
import { Photo } from "../Photo";
import styles from "./AboutSection.module.css";

const points = [
  "Skin, hair, scalp and nail concerns",
  "Medical and cosmetic care together",
  "Options explained in plain words",
  "Follow-up built into the plan",
];

export function AboutSection() {
  return (
    <section className="section" aria-labelledby="about-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.photos} data-reveal>
          <Photo name="lounge" alt="A quiet clinic lounge in soft pink light" sizes="(max-width: 860px) 65vw, 30vw" />
          <Photo name="clinical-facial" alt="A practitioner treating a patient's forehead with a handheld device" sizes="(max-width: 860px) 55vw, 26vw" />
        </div>
        <div className={styles.copy} data-reveal>
          <h2 id="about-title">A calmer way to look after your skin</h2>
          <p className="lead">Skin problems can be uncomfortable, and tiring to manage alone. Good care starts with listening, looking closely and explaining what is going on.</p>
          <p className="soft">From a rash that won&apos;t settle to hair that has started to thin, the aim is the same: a diagnosis you understand and treatment that suits your life.</p>
          <ul>
            {points.map((p) => <li key={p}><span><Icon name="check" size={16} /></span>{p}</li>)}
          </ul>
          <ButtonLink href="/about" variant="outline">More about the clinic</ButtonLink>
        </div>
      </div>
    </section>
  );
}
