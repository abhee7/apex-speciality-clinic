"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { sample } from "@/data/clinic";
import { testimonials } from "@/data/testimonials";
import { Icon } from "./Icon";
import styles from "./TestimonialCarousel.module.css";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const count = testimonials.length;
  const go = (next: number) => setIndex((next + count) % count);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1);
    else if (e.key === "ArrowRight") go(index + 1);
    else return;
    e.preventDefault();
  };

  return (
    <section aria-roledescription="carousel" aria-label={sample.testimonials ? "Sample testimonials" : "Patient testimonials"} onKeyDown={onKeyDown}>
      {sample.testimonials && <p className={styles.label}>Sample text, not patient reviews</p>}
      <div
        className={styles.slides}
        aria-live="polite"
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const moved = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(moved) > 45) go(index + (moved < 0 ? 1 : -1));
        }}
        onPointerCancel={() => { startX.current = null; }}
      >
        {testimonials.map((t, i) => (
          <figure
            key={t.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            className={`${styles.slide} ${i === index ? styles.active : ""}`}
            inert={i !== index}
          >
            <blockquote>{t.quote}</blockquote>
            <figcaption><strong>{t.name}</strong><span>{t.detail}</span></figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => go(index - 1)} aria-label="Previous testimonial"><Icon name="left" /></button>
        <button type="button" className={styles.arrow} onClick={() => go(index + 1)} aria-label="Next testimonial"><Icon name="right" /></button>
        <div className={styles.dots}>
          {testimonials.map((t, i) => (
            <button key={t.id} type="button" className={styles.dot} aria-label={`Show testimonial ${i + 1}`} aria-current={i === index ? "true" : undefined} onClick={() => go(i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
