import Link from "next/link";
import { clinic, emailHref, phoneHref, sample } from "@/data/clinic";
import { featuredTreatments } from "@/data/treatments";
import styles from "./Footer.module.css";
import { navItems } from "./navigation";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className={`dark ${styles.footer}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <Wordmark />
          <p>{clinic.tagline}.</p>
          {clinic.social.length > 0 && (
            <ul className={styles.social}>
              {clinic.social.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
        <nav aria-labelledby="footer-pages">
          <h2 id="footer-pages">Clinic</h2>
          <ul>
            {navItems.filter((n) => n.href !== "/").map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-labelledby="footer-treatments">
          <h2 id="footer-treatments">Treatments</h2>
          <ul>
            {featuredTreatments.map((t) => <li key={t.slug}><Link href={`/treatments/${t.slug}`}>{t.name}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2>Visit us</h2>
          <address>
            {clinic.address.map((line) => <span key={line}>{line}</span>)}
            <a href={phoneHref}>{clinic.phone.display}</a>
            {clinic.email && <a href={emailHref}>{clinic.email}</a>}
          </address>
          <dl className={styles.hours}>
            {clinic.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}
          </dl>
        </div>
      </div>
      <div className={`container ${styles.end}`}>
        <p>This website gives general information. It doesn&apos;t replace an examination or advice from a doctor. In an emergency, contact your local emergency service.</p>
        {sample.testimonials && <p>Website preview: testimonials are samples and most photos are stock images.</p>}
      </div>
    </footer>
  );
}
