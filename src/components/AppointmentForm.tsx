"use client";

import { useEffect, useRef } from "react";
import { categories, treatments } from "@/data/treatments";
import { useDemoForm } from "@/lib/useDemoForm";
import { localToday, optional, required, validEmail, validFutureDate, validName, validPhone } from "@/lib/validation";
import { Field } from "./Field";
import { FormSuccess, SubmitButton } from "./FormParts";
import styles from "./Form.module.css";

// Same order as the fields, so focus moves to the first one that needs fixing.
const rules = {
  name: validName,
  phone: validPhone,
  email: optional(validEmail),
  date: validFutureDate,
  treatment: required("Choose a treatment, or pick \"I'm not sure\"."),
  message: () => "",
  consent: required("Tick the box to continue."),
};

type AppointmentFormProps = {
  /** Treatment slug to preselect. A valid ?treatment= value in the URL wins. */
  defaultTreatment?: string;
  /** Single column, for narrow places such as a sidebar. */
  compact?: boolean;
};

export function AppointmentForm({ defaultTreatment = "", compact = false }: AppointmentFormProps) {
  const { status, onSubmit, reset, field } = useDemoForm(rules);
  const form = useRef<HTMLFormElement>(null);
  const done = status === "success";

  // Browser-only values, applied after load so the page can stay fully static.
  useEffect(() => {
    if (done || !form.current) return;
    const date = form.current.querySelector<HTMLInputElement>('[name="date"]');
    if (date) date.min = localToday();
    const wanted = new URLSearchParams(window.location.search).get("treatment");
    const select = form.current.querySelector<HTMLSelectElement>('[name="treatment"]');
    if (select && wanted && treatments.some((t) => t.slug === wanted)) select.value = wanted;
  }, [done]);

  if (done) {
    return <FormSuccess title="The form works, but nothing is booked" text="This is a demo. No appointment was made and your details were not sent. Please contact the clinic directly to arrange a visit." onReset={reset} />;
  }
  return (
    <form ref={form} className={`${styles.form} ${compact ? styles.compact : ""}`} onSubmit={onSubmit} noValidate aria-label="Appointment request" aria-busy={status === "loading"}>
      <Field label="Full name" autoComplete="name" required {...field("name")} />
      <Field label="Phone" type="tel" autoComplete="tel" required {...field("phone")} />
      <Field label="Email" type="email" autoComplete="email" {...field("email")} />
      <Field label="Preferred date" type="date" required {...field("date")} />
      <div className={styles.full}>
        <Field label="What would you like help with?" type="select" defaultValue={defaultTreatment} required {...field("treatment")}>
          <option value="">Choose a treatment</option>
          <option value="unsure">I&apos;m not sure</option>
          {categories.map((c) => (
            <optgroup key={c.id} label={c.name}>
              {treatments.filter((t) => t.category === c.id).map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
            </optgroup>
          ))}
        </Field>
      </div>
      {!compact && <Field label="Anything else we should know?" type="textarea" hint="Please leave out private medical details." {...field("message")} />}
      <Field label="I agree to be contacted about this request." type="checkbox" required {...field("consent")} />
      <SubmitButton loading={status === "loading"}>Request appointment</SubmitButton>
    </form>
  );
}
