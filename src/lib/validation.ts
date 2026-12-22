/** Validators return an error message, or "" when the value is fine. */
export type Validator = (value: string) => string;

export const validName: Validator = (v) => (v.trim().length < 2 ? "Enter your full name." : "");

export const validPhone: Validator = (v) => {
  const digits = v.replace(/\D/g, "");
  const ok = /^\+?[\d\s().-]+$/.test(v.trim()) && digits.length >= 7 && digits.length <= 15;
  return ok ? "" : "Enter a phone number with 7 to 15 digits.";
};

export const validEmail: Validator = (v) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter an email address, such as name@example.com.";

/** Empty is allowed; anything typed must be valid. */
export const optional = (check: Validator): Validator => (v) => (v.trim() ? check(v) : "");

export const required = (message: string): Validator => (v) => (v.trim() ? "" : message);

/** Today as yyyy-mm-dd in the visitor's own time zone. */
export function localToday(): string {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

export const validFutureDate: Validator = (v) => {
  if (!v) return "Choose a preferred date.";
  return v < localToday() ? "Choose today or a later date." : "";
};
