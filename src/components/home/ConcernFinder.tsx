"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { Concern } from "@/data/concerns";
import { Icon } from "../Icon";
import styles from "./ConcernFinder.module.css";

/** Columns left for the "Not sure?" tile in a row of four. A single treatment takes two. */
const fill = (count: number) => (count === 1 ? 2 : 4 - count);

/** Pick a concern to see the treatments whose pages cover it. */
export function ConcernFinder({ concerns }: { concerns: Concern[] }) {
  const [active, setActive] = useState(concerns[0].id);
  const current = concerns.find((c) => c.id === active) ?? concerns[0];
  const count = current.treatments.length;

  return (
    <section className={`container ${styles.wrap}`} aria-labelledby="finder-title">
      <div className={styles.panel}>
        <h2 id="finder-title">What would you like help with?</h2>
        <div role="group" aria-labelledby="finder-title" className={styles.choices}>
          {concerns.map((c) => (
            <button key={c.id} type="button" aria-pressed={c.id === active} onClick={() => setActive(c.id)}>{c.name}</button>
          ))}
        </div>
        <p role="status" className="sr-only">{count} {count === 1 ? "treatment" : "treatments"} for {current.name.toLowerCase()}</p>
        <div className={styles.stack}>
          {concerns.map((c) => (
            <ul key={c.id} hidden={c.id !== active} className={styles.results} aria-label={c.name} style={{ "--fill": fill(c.treatments.length) } as CSSProperties}>
              {c.treatments.map((t) => (
                <li key={t.slug} className={styles.result}>
                  <div className={styles.photo}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- Photo would send the data for every image to the browser */}
                    <img src={t.srcSet.split(" ")[0]} srcSet={t.srcSet} sizes="(max-width: 599px) 7rem, (max-width: 999px) 46vw, 300px" alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className={styles.text}>
                    <h3><Link href={`/treatments/${t.slug}`}>{t.name}</Link></h3>
                    <p>{t.short}</p>
                    {t.downtime && <p className={styles.meta}><strong>Downtime</strong>{t.downtime}</p>}
                  </div>
                </li>
              ))}
              <li className={`${styles.result} ${styles.unsure}`}>
                <h3><Link href="/appointment">Not sure? Start with a consultation</Link></h3>
                <span><Icon name="arrow" size={22} /></span>
              </li>
            </ul>
          ))}
        </div>
        <p className={styles.small}>These are starting points, not a diagnosis. The doctor will advise what suits you after an examination.</p>
      </div>
    </section>
  );
}
