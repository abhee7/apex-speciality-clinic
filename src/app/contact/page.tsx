import { ContactCard } from "@/components/ContactCard";
import { ContactForm } from "@/components/ContactForm";
import { MapPanel } from "@/components/MapPanel";
import { PageHero } from "@/components/PageHero";
import { clinic } from "@/data/clinic";
import { pageMetadata } from "@/lib/metadata";
import styles from "./contact.module.css";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Call or message ${clinic.name} in ${clinic.area}, check opening hours and get directions.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero title="Get in touch" text="Call or message for the quickest reply, or use the form for general questions." crumbs={[{ label: "Contact" }]} />
      <section className="section">
        <div className={`container ${styles.layout}`}>
          <div className={`tint ${styles.form}`}>
            <h2>Send a message</h2>
            <p className={`soft ${styles.text}`}>For anything urgent, don&apos;t wait for a reply. Call the clinic or your local emergency number.</p>
            <ContactForm />
          </div>
          <ContactCard />
        </div>
      </section>
      <section className={`container ${styles.map}`} aria-label="Location"><MapPanel /></section>
    </>
  );
}
