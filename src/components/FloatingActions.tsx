"use client";

import { useEffect, useState } from "react";
import { whatsappHref } from "@/data/clinic";
import styles from "./FloatingActions.module.css";
import { Icon } from "./Icon";

/** WhatsApp and back-to-top buttons. They appear once the first screen has scrolled by. */
export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`${styles.stack} ${visible ? styles.visible : ""}`}>
      <button
        type="button"
        className={styles.top}
        onClick={() => {
          window.scrollTo({ top: 0 });
          document.getElementById("main")?.focus({ preventScroll: true });
        }}
      >
        <span className="sr-only">Back to top</span>
        <Icon name="up" size={22} />
      </button>
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={styles.chat}>
        <Icon name="chat" size={26} />
        <span className="sr-only">Message us on WhatsApp, opens in a new tab</span>
      </a>
    </div>
  );
}
