import Link from "next/link";
import type { ReactNode } from "react";
import type { ImageName } from "@/data/images";
import { Photo } from "./Photo";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  title: string;
  text?: string;
  /** Trail after "Home". The last item is the current page and needs no href. */
  crumbs: { label: string; href?: string }[];
  image?: ImageName;
  imageAlt?: string;
  /** Leaves room at the bottom for the next block to overlap the panel. */
  overlap?: boolean;
  children?: ReactNode;
};

export function PageHero({ title, text, crumbs, image, imageAlt = "", overlap, children }: PageHeroProps) {
  return (
    <section className={`dark ${styles.hero} ${overlap ? styles.overlap : ""}`}>
      <div className={`container ${styles.grid} ${image ? "" : overlap ? styles.single : styles.plain}`}>
        <div className={styles.copy}>
          <nav aria-label="Breadcrumb">
            <ol className={styles.crumbs}>
              <li><Link href="/">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
              ))}
            </ol>
          </nav>
          <h1>{title}</h1>
          {text && <p className="lead">{text}</p>}
          {children && <div className={styles.extra}>{children}</div>}
        </div>
        {/* Echoes the logo: a filled circle and a ring, with the photo between them. */}
        {image && <div className={styles.art}><Photo name={image} alt={imageAlt} priority sizes="(max-width: 899px) 92vw, 44vw" /></div>}
        {!image && !overlap && <div className={styles.circles} aria-hidden="true" />}
      </div>
    </section>
  );
}
