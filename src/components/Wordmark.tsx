import Link from "next/link";
import { clinic } from "@/data/clinic";
import styles from "./Wordmark.module.css";

/** Text logo with a simple overlapping-circles mark. Swap for the clinic's logo. */
export function Wordmark() {
  return (
    <Link href="/" className={styles.mark} aria-label={`${clinic.name} ${clinic.descriptor}, home`}>
      <svg width="38" height="26" viewBox="0 0 38 26" aria-hidden="true">
        <circle cx="13" cy="13" r="12" fill="var(--accent)" />
        <circle cx="25" cy="13" r="11.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span>
        <strong>{clinic.name}</strong>
        <small>{clinic.descriptor}</small>
      </span>
    </Link>
  );
}
