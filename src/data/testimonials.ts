export type Testimonial = { id: string; quote: string; name: string; detail: string };

/**
 * SAMPLE TEXT, not real reviews. Only publish genuine testimonials that
 * patients have agreed to share, and follow local rules on medical advertising.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "A patient's own words about their first visit go here. Two or three sentences read best at this size.",
    name: "Patient name",
    detail: "Shared with consent, treatment type",
  },
  {
    id: "t2",
    quote: "Use this space for a comment on how clearly the diagnosis and the options were explained.",
    name: "Patient name",
    detail: "Shared with consent, treatment type",
  },
  {
    id: "t3",
    quote: "A longer-term patient could describe what follow-up care was like, and how the plan changed over time.",
    name: "Patient name",
    detail: "Shared with consent, treatment type",
  },
];
