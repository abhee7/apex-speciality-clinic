import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className={`section tint ${styles.page}`}>
      <div className="container">
        <h1>We can&apos;t find that page</h1>
        <p className="lead">The link may be old or mistyped. Try one of these instead.</p>
        <div className={styles.actions}>
          <ButtonLink href="/">Go to the homepage</ButtonLink>
          <ButtonLink href="/treatments" variant="outline" arrow={false}>Browse treatments</ButtonLink>
        </div>
      </div>
    </section>
  );
}
