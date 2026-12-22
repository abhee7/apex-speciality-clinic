"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { clinic, phoneHref } from "@/data/clinic";
import { ButtonLink } from "./ButtonLink";
import styles from "./Header.module.css";
import { Icon } from "./Icon";
import { MobileNav } from "./MobileNav";
import { isActive, navItems, treatmentGroups } from "./navigation";
import { Wordmark } from "./Wordmark";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // The new look has a floating bar. It is only on the homepage for now.
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${pathname === "/" ? styles.floating : ""}`}>
      <div className={`container ${styles.bar}`}>
        <Wordmark />
        <nav className={styles.nav} aria-label="Main">
          <ul>
            {navItems.map((item) =>
              item.href === "/treatments" ? (
                // A new key per page closes the menu after navigation.
                <TreatmentsMenu key={`menu-${pathname}`} active={isActive(pathname, item.href)} />
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className={styles.actions}>
          <a href={phoneHref} className={styles.phone}>
            <Icon name="phone" size={18} />
            <span className="sr-only">Call </span>
            {clinic.phone.display}
          </a>
          <ButtonLink href="/appointment" className={styles.book}>Book a visit</ButtonLink>
          <MobileNav key={pathname} />
        </div>
      </div>
    </header>
  );
}

function TreatmentsMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const pressedWith = useRef("");
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <li
      ref={root}
      className={styles.hasMenu}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        closeTimer.current = setTimeout(() => setOpen(false), 180);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Link href="/treatments" className={styles.link} aria-current={active ? "page" : undefined}>Treatments</Link>
      <button
        ref={button}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="treatments-menu"
        onPointerDown={(e) => { pressedWith.current = e.pointerType; }}
        // Hover has already opened it for mouse users, so a mouse click keeps it open.
        onClick={(e) => setOpen((v) => (e.detail > 0 && pressedWith.current === "mouse") || !v)}
      >
        <span className="sr-only">Show treatments menu</span>
        <Icon name="down" size={16} />
      </button>
      <div id="treatments-menu" className={styles.menu} hidden={!open}>
        {treatmentGroups.map((group) => (
          <div key={group.id}>
            <p id={`menu-${group.id}`}>{group.name}</p>
            <ul aria-labelledby={`menu-${group.id}`}>
              {group.items.map((t) => (
                <li key={t.slug}><Link href={`/treatments/${t.slug}`}>{t.name}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <Link href="/treatments" className={styles.all}>
          See all treatments <Icon name="arrow" size={22} />
        </Link>
      </div>
    </li>
  );
}
