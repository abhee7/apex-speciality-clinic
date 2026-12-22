"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Validator } from "./validation";

type Status = "idle" | "loading" | "success";

/**
 * Validation and demo submission shared by both forms. Nothing leaves the
 * browser. To go live, replace the timer in `onSubmit` with a real request.
 */
export function useDemoForm(rules: Record<string, Validator>) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const check = (name: string, value: string) => setErrors((prev) => ({ ...prev, [name]: rules[name]?.(value) ?? "" }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    for (const [name, rule] of Object.entries(rules)) next[name] = rule(String(data.get(name) ?? ""));
    setErrors(next);
    const firstInvalid = Object.keys(rules).find((name) => next[name]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("loading");
    timer.current = setTimeout(() => setStatus("success"), 900);
  };

  const reset = () => {
    setErrors({});
    setStatus("idle");
  };

  /** Props shared by every field: check on blur, and while fixing an error. */
  const field = (name: string) => ({
    name,
    error: errors[name],
    onBlur: (value: string) => { if (value || errors[name]) check(name, value); },
    onChange: (value: string) => { if (errors[name]) check(name, value); },
  });

  return { status, onSubmit, reset, field };
}
