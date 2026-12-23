"use client";

import { useId, useState, type ReactNode } from "react";
import styles from "./Form.module.css";

type FieldProps = {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  type?: "text" | "tel" | "email" | "date" | "textarea" | "select" | "checkbox";
  autoComplete?: string;
  required?: boolean;
  defaultValue?: string;
  /** Stops typing at this length. A textarea also shows how much is used. */
  maxLength?: number;
  /** Id of other text that describes the field, such as a privacy notice. */
  describedBy?: string;
  /** <option> elements for a select. */
  children?: ReactNode;
  onBlur: (value: string) => void;
  onChange: (value: string) => void;
};

export function Field({ label, name, error, hint, type = "text", autoComplete, required = false, defaultValue, maxLength, describedBy: extra, children, onBlur, onChange }: FieldProps) {
  const id = useId();
  const [length, setLength] = useState(defaultValue?.length ?? 0);
  const describedBy = [hint && `${id}-hint`, extra, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const shared = { id, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, "aria-required": required || undefined };
  const message = error ? <p id={`${id}-error`} className={styles.error}>{error}</p> : null;

  if (type === "checkbox") {
    return (
      <div className={`${styles.field} ${styles.full}`}>
        <div className={styles.check}>
          <input {...shared} type="checkbox" value="yes" onChange={(e) => onChange(e.target.checked ? "yes" : "")} />
          <label htmlFor={id}>{label}</label>
        </div>
        {message}
      </div>
    );
  }

  const text = { ...shared, defaultValue };
  const counted = type === "textarea" && maxLength !== undefined;
  return (
    <div className={`${styles.field} ${type === "textarea" ? styles.full : ""}`}>
      <label htmlFor={id}>{label}{!required && <span> (optional)</span>}</label>
      {type === "textarea" ? (
        <textarea {...text} rows={4} maxLength={maxLength} onBlur={(e) => onBlur(e.target.value)} onChange={(e) => { setLength(e.target.value.length); onChange(e.target.value); }} />
      ) : type === "select" ? (
        <select {...text} onBlur={(e) => onBlur(e.target.value)} onChange={(e) => onChange(e.target.value)}>{children}</select>
      ) : (
        <input {...text} type={type} autoComplete={autoComplete} maxLength={maxLength} onBlur={(e) => onBlur(e.target.value)} onChange={(e) => onChange(e.target.value)} />
      )}
      {(hint || counted) && (
        <div className={styles.meta}>
          {hint && <p id={`${id}-hint`} className={styles.hint}>{hint}</p>}
          {/* The limit itself is in the hint; the running count is for sighted users. */}
          {counted && <p className={styles.hint} aria-hidden="true">{length}/{maxLength}</p>}
        </div>
      )}
      {message}
    </div>
  );
}
