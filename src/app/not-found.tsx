import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHero } from "@/components/PageHero";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={styles.page}>
      <PageHero title="We can't find that page" text="The link may be old or mistyped. Try one of these instead." crumbs={[{ label: "Page not found" }]}>
        <div className={styles.actions}>
          <ButtonLink href="/" variant="accent">Go to the homepage</ButtonLink>
          <ButtonLink href="/treatments" variant="outline" arrow={false}>Browse treatments</ButtonLink>
        </div>
      </PageHero>
    </div>
  );
}
