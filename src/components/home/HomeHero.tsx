import { clinic, phoneHref } from "@/data/clinic";
import { ButtonLink } from "../ButtonLink";
import { Icon } from "../Icon";
import { Photo } from "../Photo";
import styles from "./HomeHero.module.css";

export function HomeHero() {
  return (
    <section className={`dark ${styles.hero}`} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-title">Clear answers for skin, hair and scalp</h1>
          <p className="lead">See a dermatologist, find out what&apos;s behind the problem, and leave with a plan you can follow.</p>
          <div className={styles.actions}>
            <ButtonLink href="/appointment" variant="accent">Request an appointment</ButtonLink>
            <ButtonLink href={phoneHref} variant="outline" arrow={false}>Call {clinic.phone.display}</ButtonLink>
          </div>
          <ul className={styles.facts}>
            {clinic.hours.filter((h) => h.time !== "Closed").map((h) => (
              <li key={h.days}><Icon name="clock" size={18} />{h.days}, {h.time}</li>
            ))}
            <li><Icon name="pin" size={18} />{clinic.area}</li>
          </ul>
        </div>
        {/* A large version of the logo: a filled circle, a photo and a ring. */}
        <div className={styles.art}>
          <Photo name="hero" priority alt="A smiling patient in a clinic chair, holding up a hand mirror" sizes="(max-width: 899px) 90vw, 44vw" />
        </div>
      </div>
    </section>
  );
}
