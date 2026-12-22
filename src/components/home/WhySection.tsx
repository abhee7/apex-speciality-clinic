import { reasons } from "@/data/clinic";
import { Photo } from "../Photo";
import { SectionHeading } from "../SectionHeading";
import styles from "./WhySection.module.css";

export function WhySection() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container">
        <SectionHeading id="why-title" align="center" title="Why choose our clinic" text="Four things you can expect at every visit." />
        <div className={styles.ring}>
          <div className={styles.photo}>
            <Photo name="portrait-calm" alt="A woman with a hand resting at her collarbone" sizes="(max-width: 700px) 80vw, 24rem" />
          </div>
          <ul>
            {reasons.map((r) => (
              <li key={r.title} data-reveal>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
