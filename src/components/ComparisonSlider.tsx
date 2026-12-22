"use client";

import { useState, type CSSProperties } from "react";
import type { Comparison } from "@/data/gallery";
import { Photo } from "./Photo";
import styles from "./ComparisonSlider.module.css";

export function ComparisonSlider({ item }: { item: Comparison }) {
  const [split, setSplit] = useState(50);
  const demo = !item.before;
  const position = { objectPosition: item.position };
  return (
    <figure>
      <div className={styles.frame} style={{ "--split": `${split}%` } as CSSProperties}>
        <Photo name={item.image} alt={demo ? `${item.title}: stock photo used to demonstrate the slider` : `${item.title}, before and after treatment`} style={position} />
        <div className={`${styles.before} ${demo ? styles.demo : ""}`} aria-hidden="true">
          <Photo name={item.before ?? item.image} alt="" style={position} />
        </div>
        <span className={`${styles.label} ${styles.start}`}>{demo ? "Before (filter)" : "Before"}</span>
        <span className={`${styles.label} ${styles.end}`}>{demo ? "After (original)" : "After"}</span>
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.handle} aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label={`Compare ${item.title.toLowerCase()} images`}
          aria-valuetext={`${split}% of the before image shown`}
        />
      </div>
      <figcaption className={styles.caption}>
        <strong>{item.title}</strong>
        <span>{demo && "Slider demo, not a patient result. "}{item.note}.</span>
      </figcaption>
    </figure>
  );
}
