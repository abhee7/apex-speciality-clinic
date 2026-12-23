import { treatments, type TreatmentSlug } from "./treatments";

/**
 * How the appointment form's treatment choice is sent to the clinic's enquiry system.
 *
 * The enquiry endpoint only accepts the 15 service names below, written exactly
 * like this. The site has 20 treatment pages, so each one is filed under the
 * closest service. The human treatment name travels separately as `concern`, so
 * the front desk still sees exactly what was picked.
 *
 * `Record<TreatmentChoice, EnquiryService>` makes `npm run typecheck` fail when a
 * treatment slug is added to `treatments.ts` without a line here, or when a value
 * is not one of the 15 names.
 */
export const enquiryServices = [
  "Acne and Pimple Treatment",
  "Acne Scar Treatment",
  "Pigmentation Treatment",
  "Melasma Treatment",
  "Hair Fall Consultation",
  "Dandruff and Scalp Treatment",
  "Skin Allergy Consultation",
  "Eczema and Psoriasis Consultation",
  "Anti-Aging Treatment",
  "Chemical Peels",
  "Laser Hair Reduction",
  "Skin Rejuvenation",
  "Mole and Wart Consultation",
  "Cosmetic Dermatology",
  "General Skin Consultation",
] as const;

export type EnquiryService = (typeof enquiryServices)[number];

/** The "I'm not sure" option in the treatment select. */
export const UNSURE = "unsure";
export type TreatmentChoice = TreatmentSlug | typeof UNSURE;

export const treatmentServices: Record<TreatmentChoice, EnquiryService> = {
  "carbon-laser": "Skin Rejuvenation",
  "q-switched-laser": "Pigmentation Treatment",
  "co2-laser": "Acne Scar Treatment",
  mnrf: "Acne Scar Treatment",
  hifu: "Anti-Aging Treatment",
  "chemical-peel": "Chemical Peels",
  hydrafacial: "Skin Rejuvenation",
  microneedling: "Acne Scar Treatment",
  "intimate-peel": "Pigmentation Treatment",
  botox: "Anti-Aging Treatment",
  "dermal-fillers": "Anti-Aging Treatment",
  "skin-boosters": "Skin Rejuvenation",
  "iv-glutathione": "Cosmetic Dermatology",
  "gfc-hair-treatment": "Hair Fall Consultation",
  "laser-hair-reduction": "Laser Hair Reduction",
  microblading: "Cosmetic Dermatology",
  "mole-removal": "Mole and Wart Consultation",
  "rf-ablation": "Mole and Wart Consultation",
  cryotherapy: "Mole and Wart Consultation",
  "steroid-injections": "General Skin Consultation",
  unsure: "General Skin Consultation",
};

/** `concern` sent for "I'm not sure". Uses an en dash (U+2013). */
export const UNSURE_CONCERN = "Not sure – would like advice";

const isChoice = (value: string): value is TreatmentChoice => Object.prototype.hasOwnProperty.call(treatmentServices, value);

/** The `service` and `concern` fields for a value of the treatment select. */
export function enquiryTreatment(value: string): { service: EnquiryService; concern: string } {
  const choice: TreatmentChoice = isChoice(value) ? value : UNSURE;
  const name = treatments.find((t) => t.slug === choice)?.name;
  return { service: treatmentServices[choice], concern: name ?? UNSURE_CONCERN };
}
