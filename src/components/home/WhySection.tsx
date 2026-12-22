import { reasons } from "@/data/clinic";
import { ButtonLink } from "../ButtonLink";
import { Photo } from "../Photo";
import styles from "./WhySection.module.css";

export function WhySection() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className={`container ${styles.grid}`}>
        <Photo name="portrait-calm" alt="A woman with a hand resting at her collarbone" sizes="(max-width: 859px) 92vw, 36vw" />
        <div>
          <h2 id="why-title">Why choose our clinic</h2>
          <p className="lead">Four things you can expect at every visit.</p>
          <ul className={styles.reasons}>
            {reasons.map((r) => (
              <li key={r.title} data-reveal>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
          <ButtonLink href="/about" variant="outline">More about the clinic</ButtonLink>
        </div>
      </div>
    </section>
  );
}
