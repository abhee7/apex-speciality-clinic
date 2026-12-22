import { ButtonLink } from "@/components/ButtonLink";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { clinic, process, reasons, sample } from "@/data/clinic";
import { pageMetadata } from "@/lib/metadata";
import styles from "./about.module.css";

export const metadata = pageMetadata({
  title: "About the clinic",
  description: `How ${clinic.name} approaches skin, hair and scalp care: careful diagnosis, clear explanations and plans that fit real life.`,
  path: "/about",
});

const spaces = [
  { image: "lounge", alt: "A quiet lounge in soft pink light" },
  { image: "waiting-room", alt: "A bright waiting area with an olive tree" },
  { image: "hallway", alt: "A warmly lit corridor with framed art" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Skin care that starts with listening"
        text="Good dermatology is part science, part conversation. We want both to feel unhurried and easy to follow."
        crumbs={[{ label: "About" }]}
        image="consultation"
        imageAlt="A practitioner talking with a seated patient in a bright room"
      />

      <section className="section">
        <div className={`container ${styles.story}`}>
          <h2>Our story</h2>
          <div className={styles.text}>
            {sample.story && <p className="note">Placeholder: replace this section with the clinic&apos;s real history, team and accreditation.</p>}
            <p>Use this space to say who founded the clinic, when it opened and the kind of patients it was set up to help. Two short paragraphs are plenty.</p>
            <p>The second paragraph can cover how the clinic works today: who patients will meet, which services are available on site, and how follow-up is handled between visits.</p>
            <ButtonLink href="/doctors" variant="outline">Meet the doctor</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <SectionHeading title="What guides our care" />
          <dl className={styles.values}>
            {reasons.map((r) => (
              <div key={r.title} data-reveal><dt>{r.title}</dt><dd>{r.text}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading title="A calm place to be seen" text={sample.photos ? "These are stock photos that show the intended mood. Swap in photos of the real clinic." : undefined} />
          <div className={styles.spaces}>
            {spaces.map((s) => <Photo key={s.image} name={s.image} alt={s.alt} sizes="(max-width: 700px) 50vw, 420px" />)}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className={`container ${styles.visit}`}>
          <h2>What happens at a visit</h2>
          <ol>
            {process.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}
          </ol>
        </div>
      </section>

      <div className={styles.end}>
        <CtaBand title="Bring us your questions" text="Whether it's new, stubborn or simply puzzling, an examination is the best place to start." image="mirror" />
      </div>
    </>
  );
}
