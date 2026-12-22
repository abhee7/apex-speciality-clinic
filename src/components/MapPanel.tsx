import { clinic, phoneHref } from "@/data/clinic";
import { ButtonLink } from "./ButtonLink";
import styles from "./MapPanel.module.css";

/** Live Google map with the address beside it. The map loads only when scrolled near. */
export function MapPanel() {
  return (
    <div className={`card ${styles.panel}`}>
      <iframe
        className={styles.map}
        src={clinic.mapEmbedUrl}
        title={`Google map showing ${clinic.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <div className={styles.details}>
        <h3>{clinic.name}</h3>
        <address>{clinic.address.map((line) => <span key={line}>{line}</span>)}</address>
        <div className={styles.actions}>
          <ButtonLink href={clinic.directionsUrl}>Get directions<span className="sr-only"> (opens in a new tab)</span></ButtonLink>
          <ButtonLink href={phoneHref} variant="outline" arrow={false}>Call {clinic.phone.display}</ButtonLink>
        </div>
      </div>
    </div>
  );
}
