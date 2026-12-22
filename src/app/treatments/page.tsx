import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { TreatmentCard } from "@/components/TreatmentCard";
import { categories, treatments } from "@/data/treatments";
import { pageMetadata } from "@/lib/metadata";
import styles from "./treatments.module.css";

export const metadata = pageMetadata({
  title: "Skin, hair and scalp treatments",
  description: "Browse laser, peels, injectables, hair treatments and minor skin procedures, with what to expect, downtime and aftercare for each.",
  path: "/treatments",
});

export default function TreatmentsPage() {
  const unconfirmed = treatments.some((t) => t.status === "placeholder");
  return (
    <>
      <PageHero
        title="Find the right place to start"
        text="See what each treatment is for, how it's done and how long it takes to recover. If you're unsure which one fits, book a consultation and we'll work it out together."
        crumbs={[{ label: "Treatments" }]}
      >
        {unconfirmed && <p className="note">Sample list: the clinic still needs to confirm which treatments it offers.</p>}
      </PageHero>

      <nav className={styles.jump} aria-label="Treatment categories">
        <ul className="container">
          {categories.map((c) => <li key={c.id}><a href={`#${c.id}`}>{c.name}</a></li>)}
        </ul>
      </nav>

      {categories.map((c) => {
        const items = treatments.filter((t) => t.category === c.id);
        return (
          <section key={c.id} id={c.id} className={`section ${styles.group}`} aria-labelledby={`${c.id}-title`}>
            <div className={`container ${items.length > 3 ? styles.split : ""}`}>
              <header className={styles.heading}>
                <h2 id={`${c.id}-title`}>{c.name}</h2>
                <p className="lead">{c.text}</p>
              </header>
              <ul className={styles.cards}>
                {items.map((t) => <li key={t.slug}><TreatmentCard treatment={t} /></li>)}
              </ul>
            </div>
          </section>
        );
      })}

      <div className={styles.end}>
        <CtaBand title="Not sure what you need?" text="Choose &quot;I'm not sure&quot; on the appointment form and describe what you've noticed." image="facial-exam" />
      </div>
    </>
  );
}
