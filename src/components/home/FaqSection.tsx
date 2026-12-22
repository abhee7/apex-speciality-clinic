import Link from "next/link";
import { generalFaqs } from "@/data/clinic";
import { FaqAccordion } from "../FaqAccordion";
import styles from "./home.module.css";

export function FaqSection() {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className={`container ${styles.faq}`}>
        <div className={styles.sticky}>
          <h2 id="faq-title">Questions before you visit</h2>
          <p className="lead">Can&apos;t find what you need? <Link href="/contact" className="text-link">Send us a message</Link>.</p>
        </div>
        <FaqAccordion items={generalFaqs} />
      </div>
    </section>
  );
}
