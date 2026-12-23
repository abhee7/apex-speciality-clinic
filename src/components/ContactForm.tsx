"use client";

import { useId } from "react";
import { pageLabel } from "@/lib/enquiry";
import { useEnquiryForm } from "@/lib/useEnquiryForm";
import { all, LIMITS, maxLength, optional, required, validEmail, validName, validPhone } from "@/lib/validation";
import { Field } from "./Field";
import { CallOrWhatsApp, FormProblem, FormSuccess, Honeypot, OfflineNotice, PrivacyNotice, SubmitButton } from "./FormParts";
import styles from "./Form.module.css";

// Same order as the fields, so focus moves to the first one that needs fixing.
// The clinic replies by phone or WhatsApp, so the number is required and email is not.
const rules = {
  name: validName,
  phone: validPhone,
  email: optional(validEmail),
  message: all(required("Tell us how we can help."), maxLength(LIMITS.message)),
  consent: required("Tick the box to continue."),
};

/** The enquiry system's field names, mapped to this form's fields. */
const serverFields: Record<string, string> = {
  full_name: "name",
  phone: "phone",
  email: "email",
  message: "message",
  consent: "consent",
};

const text = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

const build = (data: FormData) => {
  const email = text(data, "email");
  return {
    kind: "question",
    full_name: text(data, "name"),
    phone: text(data, "phone"),
    ...(email ? { email } : {}),
    message: text(data, "message"),
    page: pageLabel(window.location.pathname),
  };
};

export function ContactForm() {
  const { status, onSubmit, reset, field, problem, reference, enabled, turnstileEnabled, turnstileRef } = useEnquiryForm({ rules, serverFields, build });
  const privacyId = useId();
  if (status === "success") {
    return (
      <FormSuccess title="Message sent" onReset={reset}>
        {reference && <p>Your reference is <strong>{reference}</strong>.</p>}
        <p>The clinic will reply by phone or WhatsApp on the number you gave. For anything urgent, don&apos;t wait: <CallOrWhatsApp />.</p>
      </FormSuccess>
    );
  }
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Contact form" aria-busy={status === "loading"}>
      <Field label="Full name" autoComplete="name" required maxLength={LIMITS.name} {...field("name")} />
      <Field label="Mobile number" type="tel" autoComplete="tel" required hint="The clinic replies by phone or WhatsApp." {...field("phone")} />
      <div className={styles.full}><Field label="Email" type="email" autoComplete="email" maxLength={LIMITS.email} {...field("email")} /></div>
      <Field label="Message" type="textarea" maxLength={LIMITS.message} hint={`Up to ${LIMITS.message} characters. Please leave out private medical details.`} required {...field("message")} />
      <Honeypot />
      <PrivacyNotice id={privacyId} turnstile={turnstileEnabled} />
      <Field label="I agree to be contacted about this message, as described in the privacy notice above." type="checkbox" required describedBy={privacyId} {...field("consent")} />
      {enabled && turnstileEnabled && <div ref={turnstileRef} className={`${styles.turnstile} ${styles.full}`} />}
      {enabled ? problem && <FormProblem key={problem.id} text={problem.text} /> : <OfflineNotice />}
      <SubmitButton loading={status === "loading"} disabled={!enabled}>Send message</SubmitButton>
    </form>
  );
}
