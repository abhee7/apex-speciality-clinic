/**
 * Connection to the clinic's enquiry system (the `public-enquiry` endpoint that
 * feeds the admin panel). Both values are public and are baked in by
 * `npm run build`, so change them in `.env.local` (see `.env.example`) and rebuild.
 * Next.js only inlines `process.env.NEXT_PUBLIC_*` when written out in full like this.
 */
export const enquiryEndpoint = (process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "").trim();
export const turnstileSiteKey = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "").trim();

/** Without an endpoint the forms still show, but can't be sent. */
export const enquiriesEnabled = enquiryEndpoint !== "";

/** Tells the admin panel which site and page an enquiry came from. */
export const pageLabel = (pathname: string) => `apex-speciality-clinic ${pathname}`.slice(0, 80);

/** The time windows the enquiry system accepts, exactly as written (with an en dash, U+2013). */
export const timeWindows = ["11 AM – 1 PM", "1 PM – 4 PM", "4 PM – 7 PM", "7 PM – 9 PM", "Any time"] as const;

export type EnquiryBody = Record<string, string | number | boolean>;

export type EnquiryResult =
  | { type: "sent"; reference: string }
  /** 400: `fields` uses the endpoint's field names, such as `preferred_date`. */
  | { type: "invalid"; error: string; fields: Record<string, string> }
  /** 429 */
  | { type: "busy" }
  /** 403, 5xx, other statuses, timeouts and network errors. */
  | { type: "failed" };

const TIMEOUT_MS = 15_000;

const readJson = async (response: Response): Promise<Record<string, unknown>> => {
  try {
    const data: unknown = await response.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : {};
  } catch {
    return {};
  }
};

/** Sends one enquiry. Never throws. `signal` lets the caller cancel, for example on unmount. */
export async function sendEnquiry(body: EnquiryBody, signal?: AbortSignal): Promise<EnquiryResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  const cancel = () => controller.abort();
  signal?.addEventListener("abort", cancel);
  try {
    const response = await fetch(enquiryEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      mode: "cors",
      credentials: "omit",
      cache: "no-store",
      signal: controller.signal,
    });
    const data = await readJson(response);
    if (response.ok) return { type: "sent", reference: typeof data.enquiry_ref === "string" ? data.enquiry_ref : "" };
    if (response.status === 429) return { type: "busy" };
    if (response.status === 400) {
      const fields: Record<string, string> = {};
      if (data.fields && typeof data.fields === "object") {
        for (const [key, value] of Object.entries(data.fields)) if (typeof value === "string" && value) fields[key] = value;
      }
      return { type: "invalid", error: typeof data.error === "string" ? data.error : "", fields };
    }
    return { type: "failed" };
  } catch {
    return { type: "failed" };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", cancel);
  }
}
