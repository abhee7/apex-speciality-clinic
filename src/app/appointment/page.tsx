import { AppointmentForm } from "@/components/AppointmentForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { clinic, phoneHref } from "@/data/clinic";
import { enquiriesEnabled } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/metadata";
import styles from "./appointment.module.css";

export const metadata = pageMetadata({
  title: "Request an appointment",
  description: "Choose a concern and a preferred date to request a dermatology appointment.",
  path: "/appointment",
});

const bring = ["A list of medicines and supplements", "Photos of anything that comes and goes", "Names of skin or hair products you use", "Previous reports or prescriptions"];

export default function AppointmentPage() {
  return (
    <>
      <PageHero title="Request an appointment" text="Tell us what you'd like help with and when suits you. It takes about two minutes." crumbs={[{ label: "Appointment" }]}>
        <p className="note">
          {enquiriesEnabled
            ? "This sends a request, not a booking. The clinic will call or WhatsApp you to confirm a time."
            : "Online requests aren't switched on yet. Please call or WhatsApp the clinic to book."}
        </p>
      </PageHero>
      <section className="section">
        <div className={`container ${styles.layout}`}>
          <div className={`tint ${styles.form}`}><AppointmentForm /></div>
          <aside className={styles.aside}>
            <section>
              <h2>What to bring</h2>
              <ul>{bring.map((b) => <li key={b}><Icon name="check" /><span>{b}</span></li>)}</ul>
            </section>
            <section>
              <h2>Prefer to talk?</h2>
              <p><a className="text-link" href={phoneHref}>Call {clinic.phone.display}</a></p>
            </section>
            <section className={styles.urgent}>
              <h2>When it can&apos;t wait</h2>
              <p>Get emergency care for swelling of the face or throat, trouble breathing, a rash with fever, or widespread blistering.</p>
            </section>
          </aside>
        </div>
      </section>
    </>
  );
}
