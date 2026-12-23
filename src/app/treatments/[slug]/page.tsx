import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { TreatmentCard } from "@/components/TreatmentCard";
import { clinic, phoneHref } from "@/data/clinic";
import { categories, getTreatment, relatedTreatments, treatments } from "@/data/treatments";
import { pageMetadata } from "@/lib/metadata";
import styles from "./treatment.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => treatments.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const treatment = getTreatment((await params).slug);
  if (!treatment) return {};
  return pageMetadata({
    title: treatment.name,
    description: `${treatment.short} What it's used for, how it's done, side effects and aftercare.`,
    path: `/treatments/${treatment.slug}`,
  });
}

export default async function TreatmentPage({ params }: Props) {
  const { slug } = await params;
  const treatment = getTreatment(slug);
  if (!treatment) notFound();

  const category = categories.find((c) => c.id === treatment.category);
  const position = treatments.indexOf(treatment);
  const previous = treatments[(position - 1 + treatments.length) % treatments.length];
  const next = treatments[(position + 1) % treatments.length];
  const bookHref = `/appointment/?treatment=${slug}`;

  return (
    <>
      <PageHero
        title={treatment.name}
        text={treatment.short}
        crumbs={[{ label: "Treatments", href: "/treatments" }, { label: treatment.name }]}
        image={treatment.image}
        imageAlt={`Stock photo illustrating ${treatment.name}`}
      >
        <ButtonLink href={bookHref} variant="accent">Request an appointment</ButtonLink>
      </PageHero>

      <div className={`container section ${styles.layout}`}>
        <article className={styles.article}>
          <p className={styles.intro}>{treatment.intro}</p>

          <section>
            <h2>What it&apos;s used for</h2>
            <ul className={styles.signs}>
              {treatment.uses.map((s) => <li key={s}><Icon name="check" /><span>{s}</span></li>)}
            </ul>
          </section>

          <section>
            <h2>How it&apos;s done</h2>
            <ol className={styles.steps}>
              {treatment.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
            </ol>
          </section>

          <section>
            <h2>Side effects and risks</h2>
            <ul className={styles.bullets}>{treatment.sideEffects.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>

          <section>
            <h2>Before and after your visit</h2>
            <ul className={styles.bullets}>{treatment.care.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>

          <section className={`tint ${styles.panel}`}>
            <h2>Tell the doctor first if</h2>
            <ul className={styles.bullets}>{treatment.tellDoctor.map((c) => <li key={c}>{c}</li>)}</ul>
          </section>

          <section>
            <h2>Common questions</h2>
            <FaqAccordion items={treatment.faqs} />
          </section>

          <p className={styles.disclaimer}>This page gives general information and can&apos;t diagnose a condition or replace advice from a qualified doctor. Results vary from person to person.</p>
        </article>

        <aside className={styles.aside} aria-label="At a glance and booking">
          <div className={`card ${styles.booking}`}>
            <h2>At a glance</h2>
            <dl>
              {category && <div><dt>Type</dt><dd>{category.name}</dd></div>}
              {treatment.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
            {treatment.status === "placeholder" && <p className="note">The clinic hasn&apos;t confirmed yet that it offers this.</p>}
            <ButtonLink href={bookHref}>Request an appointment</ButtonLink>
            <a className={styles.call} href={phoneHref}><Icon name="phone" /> Call {clinic.phone.display}</a>
          </div>
        </aside>
      </div>

      <section className="section tint">
        <div className="container">
          <SectionHeading title="You may also want to read" action={<ButtonLink href="/treatments" variant="outline" arrow={false}>All treatments</ButtonLink>} />
          <ul className={styles.related}>
            {relatedTreatments(treatment).map((t) => <li key={t.slug}><TreatmentCard treatment={t} /></li>)}
          </ul>
        </div>
      </section>

      <nav className={`container ${styles.pager}`} aria-label="More treatments">
        <Link href={`/treatments/${previous.slug}`}><Icon name="left" /><span><small>Previous</small>{previous.name}</span></Link>
        <Link href={`/treatments/${next.slug}`}><span><small>Next</small>{next.name}</span><Icon name="right" /></Link>
      </nav>
    </>
  );
}
