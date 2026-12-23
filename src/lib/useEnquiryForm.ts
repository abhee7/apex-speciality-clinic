"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { enquiriesEnabled, sendEnquiry, turnstileSiteKey, type EnquiryBody } from "./enquiry";
import { useTurnstile } from "./useTurnstile";
import type { Validator } from "./validation";

type Status = "idle" | "loading" | "success";

/** A form-level message shown above the submit button. `id` changes for each new message, so it is announced and focused again. */
export type Problem = { id: number; kind: "invalid" | "check" | "busy" | "failed"; text: string };

type Options = {
  /** Client checks, in the same order as the fields, so focus moves to the first one that needs fixing. */
  rules: Record<string, Validator>;
  /** The endpoint's field names mapped to this form's field names, for errors the server returns. */
  serverFields: Record<string, string>;
  /** Builds the kind-specific part of the request from valid form data. */
  build: (data: FormData) => EnquiryBody;
};

// The endpoint rejects forms sent less than 3 seconds or more than 2 hours after they appeared.
const MIN_AGE = 3_200;
const MAX_AGE = 2 * 60 * 60 * 1000 - 60_000;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Validation and sending shared by both forms: client checks with focus on the first
 * error, the honeypot and timing fields, Turnstile, and the endpoint's answers.
 */
export function useEnquiryForm({ rules, serverFields, build }: Options) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  /** Errors from the server. Kept until that field changes, because the client check can't see them. */
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState<Problem | null>(null);
  const [reference, setReference] = useState("");
  const turnstile = useTurnstile(turnstileSiteKey);
  const renderedAt = useRef(0);
  const inFlight = useRef<AbortController | null>(null);

  useEffect(() => {
    renderedAt.current = Date.now();
    return () => inFlight.current?.abort();
  }, []);

  const report = (kind: Problem["kind"], text: string) => setProblem((p) => ({ id: (p?.id ?? 0) + 1, kind, text }));

  const check = (name: string, value: string) => setErrors((prev) => ({ ...prev, [name]: rules[name]?.(value) ?? "" }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!enquiriesEnabled || status === "loading") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const focus = (name: string) => form.querySelector<HTMLElement>(`[name="${name}"]`)?.focus();

    const next: Record<string, string> = {};
    for (const [name, rule] of Object.entries(rules)) next[name] = rule(String(data.get(name) ?? ""));
    setErrors(next);
    setServerErrors({});
    const firstInvalid = Object.keys(rules).find((name) => next[name]);
    if (firstInvalid) {
      setProblem(null);
      focus(firstInvalid);
      return;
    }

    const token = turnstile.getToken();
    if (turnstile.enabled && !token) {
      report("check", turnstile.failed
        ? "The security check couldn't load or didn't finish. Check your connection and try again, or call or WhatsApp the clinic."
        : "Please complete the security check just above the button, then send again.");
      return;
    }

    setProblem(null);
    setStatus("loading");
    const controller = new AbortController();
    inFlight.current = controller;
    let age = Date.now() - renderedAt.current;
    if (age > MAX_AGE) {
      // Open for hours: count from now, with the same short pause a fresh form would have.
      renderedAt.current = Date.now();
      age = 0;
    }
    if (age < MIN_AGE) await wait(MIN_AGE - age);
    if (controller.signal.aborted) return;

    const result = await sendEnquiry({
      ...build(data),
      consent: true,
      website: String(data.get("website") ?? ""),
      rendered_at: renderedAt.current,
      ...(token ? { turnstile_token: token } : {}),
    }, controller.signal);
    if (controller.signal.aborted) return; // the form has gone
    inFlight.current = null;
    turnstile.reset();

    if (result.type === "sent") {
      setReference(result.reference);
      setStatus("success");
      return;
    }
    setStatus("idle");
    if (result.type === "invalid") {
      const mapped: Record<string, string> = {};
      for (const [key, message] of Object.entries(result.fields)) {
        const name = serverFields[key];
        if (name && !mapped[name]) mapped[name] = message;
      }
      const first = Object.keys(rules).find((name) => mapped[name]);
      if (first) {
        setServerErrors(mapped);
        focus(first);
        return;
      }
      report("invalid", `${result.error || "The clinic's system couldn't accept this request."} Please check your details and try again, or call or WhatsApp the clinic.`);
    } else if (result.type === "busy") {
      report("busy", "There have been too many requests from this connection or number for now. Please call or WhatsApp the clinic instead.");
    } else {
      report("failed", "Sorry, your request couldn't be sent. Please try again in a few minutes, or call or WhatsApp the clinic.");
    }
  };

  const reset = () => {
    setErrors({});
    setServerErrors({});
    setProblem(null);
    setReference("");
    setStatus("idle");
    renderedAt.current = Date.now();
  };

  /** Props shared by every field: check on blur, and while fixing an error. */
  const field = (name: string) => ({
    name,
    error: serverErrors[name] || errors[name],
    onBlur: (value: string) => { if (value || errors[name]) check(name, value); },
    onChange: (value: string) => {
      if (serverErrors[name]) setServerErrors((prev) => ({ ...prev, [name]: "" }));
      if (errors[name]) check(name, value);
    },
  });

  return {
    status, onSubmit, reset, field, problem, reference,
    /** False while no endpoint is configured: the form shows, but can't be sent. */
    enabled: enquiriesEnabled,
    /** Whether a Turnstile widget is used, and the ref for its container. */
    turnstileEnabled: turnstile.enabled,
    turnstileRef: turnstile.ref,
  };
}
