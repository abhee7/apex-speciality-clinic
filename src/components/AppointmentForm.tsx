"use client";

import { useEffect, useId, useRef } from "react";
import { clinic } from "@/data/clinic";
import { enquiryTreatment, UNSURE } from "@/data/treatmentServices";
import { categories, treatments } from "@/data/treatments";
import { pageLabel, timeWindows } from "@/lib/enquiry";
import { useEnquiryForm } from "@/lib/useEnquiryForm";
import { addDays, APPOINTMENT_DAYS_AHEAD, clinicToday, LIMITS, maxLength, optional, required, validAppointmentDate, validEmail, validName, validPhone } from "@/lib/validation";
import { Field } from "./Field";
import { CallOrWhatsApp, FormProblem, FormSuccess, Honeypot, OfflineNotice, PrivacyNotice, SubmitButton } from "./FormParts";
import styles from "./Form.module.css";

// Same order as the fields, so focus moves to the first one that needs fixing.
const rules = {
  name: validName,
  phone: validPhone,
  email: optional(validEmail),
  date: validAppointmentDate,
  time: required("Choose a time that suits you, or \"Any time\"."),
  treatment: required("Choose a treatment, or pick \"I'm not sure\"."),
  message: maxLength(LIMITS.message),
  consent: required("Tick the box to continue."),
};

/** The enquiry system's field names, mapped to this form's fields. */
const serverFields: Record<string, string> = {
  full_name: "name",
  phone: "phone",
  email: "email",
  preferred_date: "date",
  preferred_time: "time",
  service: "treatment",
  concern: "treatment",
  message: "message",
  consent: "consent",
};

const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

const build = (data: FormData) => {
  const email = text(data, "email");
  const message = text(data, "message");
  return {
    kind: "appointment",
    full_name: text(data, "name"),
    phone: text(data, "phone"),
    ...(email ? { email } : {}),
    ...enquiryTreatment(text(data, "treatment")),
    preferred_date: text(data, "date"),
    preferred_time: text(data, "time"),
    ...(message ? { message } : {}),
    page: pageLabel(window.location.pathname),
  };
};

const openingHours = clinic.hours.filter((h) => h.time !== "Closed").map((h) => `${h.days} ${h.time}`).join(", ");

type AppointmentFormProps = {
  /** Treatment slug to preselect. A valid ?treatment= value in the URL wins. */
  defaultTreatment?: string;
  /** Single column, for narrow places such as a sidebar. */
  compact?: boolean;
};

export function AppointmentForm({ defaultTreatment = "", compact = false }: AppointmentFormProps) {
  const { status, onSubmit, reset, field, problem, reference, enabled, turnstileEnabled, turnstileRef } = useEnquiryForm({ rules, serverFields, build });
  const form = useRef<HTMLFormElement>(null);
  const privacyId = useId();
  const done = status === "success";

  // Browser-only values, applied after load so the page can stay fully static.
  useEffect(() => {
    if (done || !form.current) return;
    const date = form.current.querySelector<HTMLInputElement>('[name="date"]');
    if (date) {
      date.min = clinicToday();
      date.max = addDays(date.min, APPOINTMENT_DAYS_AHEAD);
    }
    const wanted = new URLSearchParams(window.location.search).get("treatment");
    const select = form.current.querySelector<HTMLSelectElement>('[name="treatment"]');
    if (select && wanted && treatments.some((t) => t.slug === wanted)) select.value = wanted;
  }, [done]);

  if (done) {
    return (
      <FormSuccess title="Request received" onReset={reset}>
        {reference && <p>Your reference is <strong>{reference}</strong>.</p>}
        <p>
          The clinic will call or WhatsApp you on the number you gave to confirm a time.
          Nothing is booked until they confirm. To change the request, <CallOrWhatsApp />{reference && " and quote the reference"}.
        </p>
      </FormSuccess>
    );
  }
  return (
    <form ref={form} className={`${styles.form} ${compact ? styles.compact : ""}`} onSubmit={onSubmit} noValidate aria-label="Appointment request" aria-busy={status === "loading"}>
      <Field label="Full name" autoComplete="name" required maxLength={LIMITS.name} {...field("name")} />
      <Field label="Mobile number" type="tel" autoComplete="tel" required hint="The clinic will call or WhatsApp you on this number." {...field("phone")} />
      <Field label="Email" type="email" autoComplete="email" maxLength={LIMITS.email} {...field("email")} />
      <Field label="Preferred date" type="date" required hint="Monday to Saturday, within the next 90 days. Closed on Sundays." {...field("date")} />
      <Field label="Preferred time" type="select" required hint={`Open ${openingHours}.`} {...field("time")}>
        <option value="">Choose a time</option>
        {timeWindows.map((t) => <option key={t} value={t}>{t}</option>)}
      </Field>
      <Field label="What would you like help with?" type="select" defaultValue={defaultTreatment} required {...field("treatment")}>
        <option value="">Choose a treatment</option>
        <option value={UNSURE}>I&apos;m not sure</option>
        {categories.map((c) => (
          <optgroup key={c.id} label={c.name}>
            {treatments.filter((t) => t.category === c.id).map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
          </optgroup>
        ))}
      </Field>
      {!compact && <Field label="Anything else we should know?" type="textarea" maxLength={LIMITS.message} hint={`Up to ${LIMITS.message} characters. Please leave out private medical details.`} {...field("message")} />}
      <Honeypot />
      <PrivacyNotice id={privacyId} turnstile={turnstileEnabled} />
      <Field label="I agree to be contacted about this request, as described in the privacy notice above." type="checkbox" required describedBy={privacyId} {...field("consent")} />
      {enabled && turnstileEnabled && <div ref={turnstileRef} className={`${styles.turnstile} ${styles.full}`} />}
      {enabled ? problem && <FormProblem key={problem.id} text={problem.text} /> : <OfflineNotice />}
      <SubmitButton loading={status === "loading"} disabled={!enabled}>Request appointment</SubmitButton>
    </form>
  );
}
