"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Icon } from "./Icon";
import styles from "./Form.module.css";

const noUpdates = () => () => {};

export function SubmitButton({ loading, children }: { loading: boolean; children: string }) {
  // Off until the scripts load. Otherwise the browser would submit the form itself
  // and put the typed details in the address.
  const ready = useSyncExternalStore(noUpdates, () => true, () => false);
  return (
    <div className={`${styles.submit} ${styles.full}`}>
      <button
        type="submit"
        className="btn"
        disabled={!ready}
        aria-disabled={loading}
        // Keeps focus in the field during the click. An error shown on blur would move the button away.
        onMouseDown={(e) => e.preventDefault()}
      >
        <span>{loading ? "Checking the form" : children}</span>
        {loading ? <span className={styles.spinner} aria-hidden="true" /> : <span className="disc"><Icon name="arrow" size={18} /></span>}
      </button>
      <p className={styles.hint}>Demo form. Nothing you type is sent or stored.</p>
    </div>
  );
}

export function FormSuccess({ title, text, onReset }: { title: string; text: string; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className={styles.success}>
      <span className={styles.tick}><Icon name="check" size={30} /></span>
      <h3>{title}</h3>
      <p>{text}</p>
      <button type="button" className="btn btn-outline" onClick={onReset}>Fill in the form again</button>
    </div>
  );
}
