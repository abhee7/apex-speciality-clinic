import type { ImageName } from "@/data/images";
import { ButtonLink } from "./ButtonLink";
import { Photo } from "./Photo";
import styles from "./CtaBand.module.css";

type CtaBandProps = { title: string; text: string; image: ImageName; href?: string; label?: string };

/** Closing call to action: a plum panel with a photo. */
export function CtaBand({ title, text, image, href = "/appointment", label = "Request an appointment" }: CtaBandProps) {
  return (
    <section className={`container ${styles.wrap}`}>
      <div className={`dark ${styles.band}`}>
        <div className={styles.copy}>
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <ButtonLink href={href} variant="accent">{label}</ButtonLink>
        </div>
        <Photo name={image} alt="" sizes="(max-width: 800px) 100vw, 45vw" className={styles.photo} />
      </div>
    </section>
  );
}
