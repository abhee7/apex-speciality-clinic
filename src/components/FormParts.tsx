"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { clinic, phoneHref, whatsappHref } from "@/data/clinic";
import { Icon } from "./Icon";
import styles from "./Form.module.css";

const noUpdates = () => () => {};

export function SubmitButton({ loading, disabled = false, children }: { loading: boolean; disabled?: boolean; children: string }) {
  // Off until the scripts load. Otherwise the browser would submit the form itself
  // and put the typed details in the address.
  const ready = useSyncExternalStore(noUpdates, () => true, () => false);
  return (
    <div className={`${styles.submit} ${styles.full}`}>
      <button
        type="submit"
        className="btn"
        disabled={!ready || disabled}
        aria-disabled={loading}
        // Keeps focus in the field during the click. An error shown on blur would move the button away.
        onMouseDown={(e) => e.preventDefault()}
      >
        <span>{loading ? "Sending" : children}</span>
        {loading ? <span className={styles.spinner} aria-hidden="true" /> : <span className="disc"><Icon name="arrow" size={18} /></span>}
      </button>
    </div>
  );
}

/** Phone and WhatsApp links, for every message that sends people elsewhere. */
export function CallOrWhatsApp() {
  return (
    <>
      call <a className={styles.inline} href={phoneHref}>{clinic.phone.display}</a> or{" "}
      <a className={styles.inline} href={whatsappHref} target="_blank" rel="noopener noreferrer">message the clinic on WhatsApp</a>
    </>
  );
}

/** Shown instead of a working submit while no enquiry endpoint is configured. */
export function OfflineNotice() {
  return (
    <div className={`note ${styles.full}`}>
      <p><strong>Online requests aren&apos;t switched on yet,</strong> so this form can&apos;t be sent. Please <CallOrWhatsApp /> instead.</p>
    </div>
  );
}

export function PrivacyNotice({ id, turnstile }: { id: string; turnstile: boolean }) {
  return (
    <p id={id} className={`${styles.hint} ${styles.full}`}>
      <strong>Privacy notice:</strong> we use these details only to reply to this request. They are sent securely to
      the clinic&apos;s enquiry system, hosted in India, and deleted after 180 days if you don&apos;t become a patient.
      You can withdraw your consent at any time by calling the clinic on <a className={styles.inline} href={phoneHref}>{clinic.phone.display}</a>.
      {turnstile && " To block spam, the form uses Cloudflare Turnstile, which checks your browser and may process technical details such as your IP address."}
    </p>
  );
}

/** A visually hidden field that people never see or reach. Bots that fill it in are quietly ignored by the clinic's system. */
export function Honeypot() {
  return (
    <div className="sr-only" aria-hidden="true" inert>
      <label>
        Website (leave empty)
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** A sending problem. Takes focus when it appears, so screen readers announce it and keyboard users start there. */
export function FormProblem({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="alert" className={`${styles.problem} ${styles.full}`}>
      <p>{text}</p>
      <p>To reach the clinic now, <CallOrWhatsApp />.</p>
    </div>
  );
}

export function FormSuccess({ title, children, onReset }: { title: string; children: ReactNode; onReset: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className={styles.success}>
      <span className={styles.tick}><Icon name="check" size={30} /></span>
      <h3>{title}</h3>
      {children}
      <button type="button" className="btn btn-outline" onClick={onReset}>Fill in the form again</button>
    </div>
  );
}
