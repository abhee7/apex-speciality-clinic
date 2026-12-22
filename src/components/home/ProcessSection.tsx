import { process } from "@/data/clinic";
import { Photo } from "../Photo";
import styles from "./ProcessSection.module.css";

export function ProcessSection() {
  return (
    <section className={`section dark ${styles.section}`} aria-labelledby="process-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.side}>
          <h2 id="process-title">From first visit to follow-up</h2>
          <p className="lead">What usually happens, and in what order.</p>
          <Photo name="consultation" alt="A practitioner talking with a seated patient in a bright room" sizes="(max-width: 860px) 92vw, 42vw" />
        </div>
        <ol className={styles.steps}>
          {process.map((s) => (
            <li key={s.title} data-reveal>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
