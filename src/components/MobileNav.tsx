"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clinic, phoneHref } from "@/data/clinic";
import { useScrollLock } from "@/lib/useScrollLock";
import { ButtonLink } from "./ButtonLink";
import { Icon } from "./Icon";
import styles from "./MobileNav.module.css";
import { isActive, navItems, treatmentGroups } from "./navigation";
import { Wordmark } from "./Wordmark";

/**
 * Full-height menu in a native modal dialog, which keeps focus inside, makes the
 * page behind it inert and closes on Escape.
 */
export function MobileNav() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    // Close if the window grows to the desktop layout.
    const wide = window.matchMedia("(min-width: 1000px)");
    const onWide = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, [open]);

  const close = () => dialog.current?.close();

  return (
    <div className={styles.root}>
      <button
        type="button"
        className={styles.open}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <span className="sr-only">Open menu</span>
        <Icon name="menu" size={26} />
      </button>
      <dialog
        ref={dialog}
        className={styles.panel}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        // Also closes when the link points to the current page.
        onClick={(e) => (e.target as HTMLElement).closest("a") && close()}
      >
        <div className={styles.top}>
          <Wordmark />
          <button type="button" className={styles.open} onClick={close}>
            <span className="sr-only">Close menu</span>
            <Icon name="close" size={26} />
          </button>
        </div>
        <nav aria-label="Mobile">
          <ul className={styles.list}>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(pathname, item.href) ? "page" : undefined}>{item.label}</Link>
                {item.href === "/treatments" && (
                  <details className={styles.sub}>
                    <summary>
                      <span className="sr-only">Browse treatments by type</span>
                      <Icon name="down" size={22} />
                    </summary>
                    {treatmentGroups.map((g) => (
                      <div key={g.id}>
                        <p>{g.name}</p>
                        <ul>
                          {g.items.map((t) => (
                            <li key={t.slug}><Link href={`/treatments/${t.slug}`}>{t.name}</Link></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </details>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <ButtonLink href="/appointment" variant="accent">Request an appointment</ButtonLink>
          <ButtonLink href={phoneHref} variant="outline" arrow={false}>Call {clinic.phone.display}</ButtonLink>
        </div>
      </dialog>
    </div>
  );
}
