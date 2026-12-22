import { process } from "@/data/clinic";
import { ButtonLink } from "../ButtonLink";
import { SectionHeading } from "../SectionHeading";
import styles from "./ProcessSection.module.css";

export function ProcessSection() {
  return (
    <section className="section dark" aria-labelledby="process-title">
      <div className="container">
        <SectionHeading
          id="process-title"
          title="From first visit to follow-up"
          text="What usually happens, and in what order."
          action={<ButtonLink href="/appointment" variant="accent">Request an appointment</ButtonLink>}
        />
        <ol className={styles.steps}>
          {process.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
