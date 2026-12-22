import { ContactCard } from "../ContactCard";
import { ContactForm } from "../ContactForm";
import { MapPanel } from "../MapPanel";
import { SectionHeading } from "../SectionHeading";
import styles from "./home.module.css";

export function ContactSection() {
  return (
    <section className="section tint" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" title="Get in touch" text="Ask a general question here. For an appointment, use the request form instead." />
        <div className={styles.contact}>
          <ContactForm />
          <ContactCard />
        </div>
      </div>
    </section>
  );
}

export function LocationSection() {
  return (
    <section className="section" aria-labelledby="location-title">
      <div className="container">
        <SectionHeading id="location-title" title="Find the clinic" />
        <MapPanel />
      </div>
    </section>
  );
}
