/** Validators return an error message, or "" when the value is fine. */
export type Validator = (value: string) => string;

/** Same limits as the clinic's enquiry system, so the server never rejects what passes here. */
export const LIMITS = { name: 80, email: 254, message: 500 } as const;

export const validName: Validator = (v) => {
  const name = v.trim();
  if (name.length < 2) return "Enter your full name.";
  return name.length > LIMITS.name ? `Keep your name to ${LIMITS.name} characters or fewer.` : "";
};

/**
 * Indian mobile numbers only, because the clinic replies by phone or WhatsApp and
 * its enquiry system accepts nothing else: an optional +91, 91 or 0, then 10 digits
 * starting with 6, 7, 8 or 9. Spaces, dashes and brackets are fine.
 */
export const validPhone: Validator = (v) => {
  const compact = v.trim().replace(/[\s()-]/g, "");
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(compact) ? "" : "Enter a 10-digit Indian mobile number, such as 98765 43210.";
};

export const validEmail: Validator = (v) => {
  const email = v.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return "Enter an email address, such as name@example.com.";
  return email.length > LIMITS.email ? "This email address is too long." : "";
};

/** Empty is allowed; anything typed must be valid. */
export const optional = (check: Validator): Validator => (v) => (v.trim() ? check(v) : "");

export const required = (message: string): Validator => (v) => (v.trim() ? "" : message);

export const maxLength = (max: number): Validator => (v) => (v.trim().length > max ? `Keep it to ${max} characters or fewer.` : "");

/** Runs each check in turn and returns the first error. */
export const all = (...checks: Validator[]): Validator => (v) => {
  for (const check of checks) {
    const error = check(v);
    if (error) return error;
  }
  return "";
};

/** Today as yyyy-mm-dd in the visitor's own time zone. */
export function localToday(): string {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

export const validFutureDate: Validator = (v) => {
  if (!v) return "Choose a preferred date.";
  return v < localToday() ? "Choose today or a later date." : "";
};

// --- Appointment dates -------------------------------------------------------
// The clinic and its enquiry system work in India time, wherever the visitor is.

export const CLINIC_TIME_ZONE = "Asia/Kolkata";
/** How far ahead a preferred date may be. */
export const APPOINTMENT_DAYS_AHEAD = 90;

/** Today as yyyy-mm-dd in the clinic's time zone. */
export function clinicToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: CLINIC_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

const asUtc = (iso: string) => new Date(`${iso}T00:00:00Z`);

/** Adds days to a yyyy-mm-dd date. */
export function addDays(iso: string, days: number): string {
  const d = asUtc(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export const isSunday = (iso: string) => asUtc(iso).getUTCDay() === 0;

/** Clinic-local today up to 90 days ahead, and not a Sunday (see `clinic.hours`). */
export const validAppointmentDate: Validator = (v) => {
  if (!v) return "Choose a preferred date.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(asUtc(v).getTime()) || addDays(v, 0) !== v) return "Enter a date such as 2027-01-15.";
  const today = clinicToday();
  if (v < today) return "Choose today or a later date.";
  if (v > addDays(today, APPOINTMENT_DAYS_AHEAD)) return `Choose a date within the next ${APPOINTMENT_DAYS_AHEAD} days.`;
  return isSunday(v) ? "The clinic is closed on Sundays. Choose a day from Monday to Saturday." : "";
};
