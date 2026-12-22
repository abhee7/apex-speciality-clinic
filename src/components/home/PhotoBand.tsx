import { ButtonLink } from "../ButtonLink";
import { Photo } from "../Photo";
import styles from "./PhotoBand.module.css";

export function PhotoBand() {
  return (
    <section className={styles.wrap} aria-labelledby="band-title">
      <div className="container">
        <div className={styles.band}>
          <Photo name="laser-arm" alt="" sizes="(max-width: 900px) 120vw, 90vw" />
          <div>
            <h2 id="band-title">Not sure what your skin needs?</h2>
            <p>You don&apos;t have to choose a treatment first. Tell us what you&apos;ve noticed and start with a consultation.</p>
            <ButtonLink href="/appointment" variant="accent">Start with a consultation</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
