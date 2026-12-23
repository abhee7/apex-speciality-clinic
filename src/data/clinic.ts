/** Clinic details used across the whole site. Address, hours and phone match the Google listing. */
export const clinic = {
  /** Search engines are blocked until this is true. Set `url` to the live domain first. */
  isLive: false,

  name: "APEX Speciality Clinic",
  descriptor: "Dermatology",
  area: "Bibwewadi, Pune",
  tagline: "Considered care for skin, hair and scalp",
  description:
    "Skin, hair and scalp care with Dr. Prernaa Suryataley at APEX Speciality Clinic in Bibwewadi, Pune. See treatments, opening hours and directions.",

  /** Used for canonical and social links. Set to the live domain, no trailing slash. */
  url: "https://apex-speciality-clinic.vercel.app",

  phone: { display: "084079 85261", e164: "+918407985261" },
  /** Digits only, with country code. Used to build the wa.me link. */
  whatsapp: "918407985261",
  whatsappMessage: "Hello, I would like to ask about an appointment at APEX Speciality Clinic.",
  /** Hidden across the site while empty. */
  email: "",

  address: [
    "1st Floor, Plot 51, Swami Vivekanand Road",
    "Near Chintamani Hospital, Jedhe Nagar, Sangam Society",
    "Bibwewadi, Pune, Maharashtra 411037",
  ],
  mapEmbedUrl: "https://www.google.com/maps?cid=10960935272857056987&hl=en&z=16&output=embed",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=APEX%20Speciality%20Clinic%2C%20Bibwewadi%2C%20Pune%20411037",

  hours: [
    { days: "Monday to Friday", time: "12–9 PM" },
    { days: "Saturday", time: "11 AM–9 PM" },
    { days: "Sunday", time: "Closed" },
  ],

  /** Add profile links to show them in the footer. */
  social: [] as { label: string; href: string }[],
};

/**
 * Which content is still sample content. Each flag controls its own notices, so
 * set one to false only when ALL of that content is real and approved.
 */
export const sample = {
  /** "Our story" on the about page. */
  story: true,
  testimonials: true,
  /** Clinic and treatment photos. */
  photos: true,
  /** Articles not yet reviewed by a dermatologist. */
  articles: true,
};

export const phoneHref = `tel:${clinic.phone.e164}`;
export const emailHref = `mailto:${clinic.email}`;
export const whatsappHref = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(clinic.whatsappMessage)}`;

export const reasons = [
  {
    title: "Diagnosis before treatment",
    text: "Skin conditions often look alike. An examination and a proper history come first, so that any plan fits the actual cause.",
  },
  {
    title: "Plans you can follow",
    text: "A short routine that fits your day usually beats a long one that doesn't. You leave knowing what to use, when, and why.",
  },
  {
    title: "Honest expectations",
    text: "You hear what a treatment can do, what it can't, how long it may take and which side effects to watch for.",
  },
  {
    title: "Care for every skin tone",
    text: "Redness, pigment and scarring show differently across skin tones. That shapes both the diagnosis and the choice of treatment.",
  },
];

export const process = [
  {
    title: "Tell us what's changed",
    text: "We talk through your symptoms, medical history, current products and anything you have already tried.",
  },
  {
    title: "Have a careful look",
    text: "The doctor examines your skin, hair or nails, and explains if a test would help to confirm the diagnosis.",
  },
  {
    title: "Agree a plan",
    text: "You go through the options, likely timelines, risks and costs together before anything starts.",
  },
  {
    title: "Review and adjust",
    text: "Skin responds over weeks, not days. Follow-ups check progress and change the plan where it's needed.",
  },
];

export const generalFaqs = [
  {
    q: "How do I prepare for a first consultation?",
    a: "Bring a list of the medicines and skin products you use, plus any previous reports. If the concern is on your face, come without make-up. For hair concerns, avoid oil and styling products that day.",
  },
  {
    q: "Do I need a referral?",
    a: "Placeholder answer. Explain whether patients can book directly, and what insurers or other doctors may need to provide.",
  },
  {
    q: "Will I be treated on the same day?",
    a: "Often the first visit is for examination and planning. Whether a procedure can happen on the same day depends on the diagnosis, your medical history and the treatment being considered.",
  },
  {
    q: "How soon will I see a difference?",
    a: "It depends on the condition. Many acne and pigment treatments need around 8 to 12 weeks before progress can be judged, and hair treatments usually take several months.",
  },
  {
    q: "Can I keep using my current skincare?",
    a: "Bring it with you or take photos of the labels. Some products can stay, while others may irritate your skin or clash with a prescribed treatment.",
  },
  {
    q: "When should I seek urgent help instead?",
    a: "Get urgent medical care for swelling of the face or throat, trouble breathing, a rash with fever, widespread blistering, or skin that is spreading, hot and very painful.",
  },
];
