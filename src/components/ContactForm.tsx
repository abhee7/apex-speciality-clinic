"use client";

import { useDemoForm } from "@/lib/useDemoForm";
import { optional, required, validEmail, validName, validPhone } from "@/lib/validation";
import { Field } from "./Field";
import { FormSuccess, SubmitButton } from "./FormParts";
import styles from "./Form.module.css";

const rules = {
  name: validName,
  email: validEmail,
  phone: optional(validPhone),
  message: required("Tell us how we can help."),
  consent: required("Tick the box to continue."),
};

export function ContactForm() {
  const { status, onSubmit, reset, field } = useDemoForm(rules);
  if (status === "success") {
    return <FormSuccess title="The form works, but nothing was sent" text="This is a demo, so your message did not reach anyone. Please contact the clinic directly by phone or email." onReset={reset} />;
  }
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-label="Contact form" aria-busy={status === "loading"}>
      <Field label="Full name" autoComplete="name" required {...field("name")} />
      <Field label="Email" type="email" autoComplete="email" required {...field("email")} />
      <div className={styles.full}><Field label="Phone" type="tel" autoComplete="tel" {...field("phone")} /></div>
      <Field label="Message" type="textarea" hint="Please leave out private medical details." required {...field("message")} />
      <Field label="I agree to be contacted about this message." type="checkbox" required {...field("consent")} />
      <SubmitButton loading={status === "loading"}>Send message</SubmitButton>
    </form>
  );
}
