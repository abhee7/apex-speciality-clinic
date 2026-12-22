import { ButtonLink } from "./ButtonLink";
import styles from "./Hero.module.css";
import { Photo } from "./Photo";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 id="hero-title">Clear answers for skin, hair and scalp</h1>
          <p className="lead">See a dermatologist, find out what&apos;s behind the problem, and leave with a plan you can follow.</p>
          <div className={styles.actions}>
            <ButtonLink href="/appointment">Request an appointment</ButtonLink>
            <ButtonLink href="/treatments" variant="outline" arrow={false}>Explore treatments</ButtonLink>
          </div>
        </div>
        <div className={styles.art}>
          <Photo name="hero" priority alt="A smiling patient in a clinic chair, holding up a hand mirror" sizes="(max-width: 860px) 92vw, 44vw" className={styles.main} />
          <div className={styles.inset}>
            <Photo name="consultation" priority alt="" sizes="180px" />
            <p><strong>Examination first</strong>Treatment is planned once the cause is clear.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
