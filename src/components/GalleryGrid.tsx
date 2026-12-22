"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { galleryCategories, type GalleryCategory, type GalleryItem } from "@/data/gallery";
import { useScrollLock } from "@/lib/useScrollLock";
import { GalleryCard } from "./GalleryCard";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import styles from "./GalleryGrid.module.css";

const options: { id: GalleryCategory | "all"; name: string }[] = [{ id: "all", name: "All" }, ...galleryCategories];

export function GalleryGrid({ items, filters = false }: { items: GalleryItem[]; filters?: boolean }) {
  const [category, setCategory] = useState<GalleryCategory | "all">("all");
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = category === "all" ? items : items.filter((i) => i.category === category);
  const current = active === null ? null : shown[active];

  useScrollLock(current !== null);
  // showModal traps focus, and closing returns focus to the card that opened it.
  useEffect(() => {
    if (current && !dialog.current?.open) dialog.current?.showModal();
  }, [current]);

  const step = (by: number) => setActive((i) => (i === null ? i : (i + by + shown.length) % shown.length));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  };

  return (
    <div>
      {filters && (
        <div role="group" aria-label="Filter photos">
          {options.map((c) => (
            <button key={c.id} type="button" className={styles.filter} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>{c.name}</button>
          ))}
          <p className="sr-only" role="status">{shown.length} photos shown</p>
        </div>
      )}
      <ul className={`${styles.grid} ${filters ? styles.spaced : ""}`}>
        {shown.map((item, i) => (
          <li key={item.image}><GalleryCard item={item} onOpen={() => setActive(i)} /></li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label="Photo viewer"
        onClose={() => setActive(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        {current && active !== null && (
          <figure>
            <Photo key={current.image} name={current.image} alt={current.caption} sizes="90vw" priority />
            <figcaption aria-live="polite">
              <span>{current.caption}</span>
              <span className={styles.count}>{active + 1} of {shown.length}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" className={`${styles.control} ${styles.close}`} onClick={() => dialog.current?.close()} aria-label="Close photo viewer"><Icon name="close" /></button>
        <button type="button" className={`${styles.control} ${styles.prev}`} onClick={() => step(-1)} aria-label="Previous photo"><Icon name="left" /></button>
        <button type="button" className={`${styles.control} ${styles.next}`} onClick={() => step(1)} aria-label="Next photo"><Icon name="right" /></button>
      </dialog>
    </div>
  );
}
