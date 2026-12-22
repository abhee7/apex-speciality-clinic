import type { ImageName } from "./images";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  minutes: number;
  image: ImageName;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
};

/** Sample articles with general information. Have a dermatologist review them before launch. */
export const blogs: BlogPost[] = [
  {
    slug: "sunscreen-you-will-actually-use",
    title: "How to choose a sunscreen you'll actually use",
    excerpt: "The best sunscreen is one you like enough to wear every day. Here is what to look for on the label.",
    topic: "Sun care",
    minutes: 3,
    image: "sunscreen",
    sections: [
      {
        heading: "Start with the label",
        paragraphs: ["Look for broad-spectrum protection, which covers both UVA and UVB, and an SPF of 30 or higher. Water resistance helps if you sweat or swim."],
      },
      {
        heading: "Match it to your skin",
        paragraphs: ["Gels and light lotions often suit oily skin, while creams suit dry skin. If you have melasma or dark marks, a tinted formula with iron oxides can add protection from visible light."],
      },
      {
        heading: "Use enough",
        paragraphs: ["Most people apply too little. Two finger-lengths is a handy guide for the face and neck."],
        list: ["Apply before you go out", "Reapply every two hours outdoors", "Reapply after swimming or heavy sweating", "Add shade, clothing and a hat"],
      },
    ],
  },
  {
    slug: "simple-routine-for-acne-prone-skin",
    title: "A simple routine for acne-prone skin",
    excerpt: "Three steps in the morning, three at night. Why doing less often works better.",
    topic: "Acne",
    minutes: 4,
    image: "gentle-care",
    sections: [
      {
        heading: "Morning",
        paragraphs: ["Wash with a gentle cleanser, use a light moisturiser if you need one, and finish with sunscreen. Choose products labelled non-comedogenic, meaning they are less likely to block pores."],
      },
      {
        heading: "Night",
        paragraphs: ["Cleanse, apply your acne treatment to the whole affected area, then moisturise. Treating only the spots you can see misses the ones that are forming."],
      },
      {
        heading: "Give it time",
        paragraphs: ["Introduce one active product at a time, starting on alternate nights. Expect to wait 8 to 12 weeks before judging the result. See a doctor sooner if spots are deep, painful or leaving scars."],
      },
    ],
  },
  {
    slug: "why-hair-sheds-after-illness",
    title: "Why hair can shed months after an illness",
    excerpt: "A sudden increase in shedding often has a trigger, and it may have happened longer ago than you think.",
    topic: "Hair",
    minutes: 3,
    image: "healthy-hair",
    sections: [
      {
        heading: "The delay is normal",
        paragraphs: ["Fever, surgery, childbirth, stress and rapid weight loss can push many hairs into their resting phase together. They fall out around two to three months later."],
      },
      {
        heading: "What usually happens next",
        paragraphs: ["Shedding of this type often settles within about six months once the trigger has passed. Regrowth takes longer to notice, because hair grows only around one centimetre a month."],
      },
      {
        heading: "When to get checked",
        paragraphs: ["Book an assessment if any of these apply."],
        list: ["Shedding lasts longer than six months", "You notice bald patches", "Your scalp is sore, red or scaly", "You also feel tired or unwell"],
      },
    ],
  },
  {
    slug: "looking-after-dry-itchy-skin",
    title: "Looking after dry, itchy skin",
    excerpt: "Small changes to bathing and moisturising can make a real difference to your skin barrier.",
    topic: "Eczema",
    minutes: 3,
    image: "cream",
    sections: [
      {
        heading: "Rethink the shower",
        paragraphs: ["Keep showers short and lukewarm. Use fragrance-free cleanser only where you need it, then pat your skin dry."],
      },
      {
        heading: "Moisturise while damp",
        paragraphs: ["Apply cream or ointment within a few minutes of bathing to hold water in. Thicker products generally work better than thin lotions on very dry skin."],
      },
      {
        heading: "Know when it's more than dryness",
        paragraphs: ["Itching that wakes you, or skin that cracks, weeps or crusts, deserves an examination. It may be eczema or an infection."],
      },
    ],
  },
  {
    slug: "when-to-have-a-mole-checked",
    title: "When to have a mole checked",
    excerpt: "A quick guide to the ABCDE signs, and why change matters most.",
    topic: "Skin checks",
    minutes: 3,
    image: "skin-check",
    sections: [
      {
        heading: "Use the ABCDE guide",
        paragraphs: ["These features don't prove that a mole is harmful, but they are good reasons to have it looked at."],
        list: ["Asymmetry: one half doesn't match the other", "Border: uneven or blurred edges", "Colour: several shades in one mole", "Diameter: larger than about 6 mm", "Evolving: changing in size, shape, colour or feel"],
      },
      {
        heading: "Check places you might miss",
        paragraphs: ["Look at your back, scalp, soles, palms and nails. In darker skin, melanoma is more often found on the hands, feet and under the nails."],
      },
      {
        heading: "Don't wait on change",
        paragraphs: ["Arrange an examination promptly for a spot that is new, changing, bleeding or not healing."],
      },
    ],
  },
  {
    slug: "preparing-for-your-first-visit",
    title: "Preparing for your first dermatology visit",
    excerpt: "Five minutes of preparation helps you get more from your appointment.",
    topic: "Your visit",
    minutes: 2,
    image: "consultation",
    sections: [
      {
        heading: "What to bring",
        paragraphs: ["A little information goes a long way."],
        list: ["Medicines and supplements you take", "Photos of rashes that come and go", "Names of products you have tried", "Previous test results"],
      },
      {
        heading: "How to arrive",
        paragraphs: ["Come without make-up or nail polish if those areas need checking. For hair concerns, wash your hair the day before and skip oil and styling products."],
      },
      {
        heading: "Questions to ask",
        paragraphs: ["Ask what the likely diagnosis is, what your options are, how long treatment may take, and which side effects should prompt a call."],
      },
    ],
  },
];

export const getPost = (slug: string) => blogs.find((b) => b.slug === slug);
