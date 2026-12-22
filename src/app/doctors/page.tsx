import { CtaBand } from "@/components/CtaBand";
import { DoctorCard } from "@/components/DoctorCard";
import { PageHero } from "@/components/PageHero";
import { doctors } from "@/data/doctors";
import { pageMetadata } from "@/lib/metadata";
import styles from "./doctors.module.css";

export const metadata = pageMetadata({
  title: "Dr. Prernaa Suryataley",
  description: "Meet Dr. Prernaa Suryataley and request an appointment for a skin, hair or scalp concern.",
  path: "/doctors",
});

export default function DoctorsPage() {
  return (
    <>
      <PageHero title="The doctor looking after you" text="Every plan begins with time to examine, explain and answer questions." crumbs={[{ label: "Doctor" }]} />
      <section className="section">
        <div className={`container ${styles.list}`}>
          {doctors.map((d) => <DoctorCard key={d.id} doctor={d} detailed />)}
        </div>
      </section>
      <CtaBand title="Something you'd like checked?" text="Tell us about your concern and when you'd like to come in." image="consultation" />
    </>
  );
}
