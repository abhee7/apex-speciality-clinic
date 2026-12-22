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
  children?: ReactNode;
};

export function PageHero({ title, text, crumbs, image, imageAlt = "", children }: PageHeroProps) {
  return (
    <section className="tint">
      <div className={`container ${styles.inner} ${image ? styles.split : ""}`}>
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
        {image && <Photo name={image} alt={imageAlt} priority sizes="(max-width: 850px) 100vw, 45vw" className={styles.photo} />}
      </div>
    </section>
  );
}
