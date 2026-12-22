import type { ImageName } from "./images";

export type Doctor = {
  id: string;
  name: string;
  /** Short line under the name. */
  focus: string;
  bio: string;
  /** Photo for the homepage, and a wider one for the doctor page. */
  portrait: ImageName;
  photo: ImageName;
  photoAlt: string;
  /** Leave these empty until confirmed. Empty details aren't shown on the site. */
  qualifications: string;
  registration: string;
  languages: string;
  interests: string[];
};

export const doctors: Doctor[] = [
  {
    id: "dr-prernaa-suryataley",
    name: "Dr. Prernaa Suryataley",
    focus: "Skin, hair and scalp care",
    bio: "Book a consultation with Dr. Prernaa to talk through your concern, have it examined and go over your options before any treatment begins.",
    portrait: "dr-prernaa",
    photo: "dr-prernaa-clinic",
    photoAlt: "Dr. Prernaa Suryataley smiling beside a laser device at the clinic",
    qualifications: "",
    registration: "",
    languages: "",
    interests: [],
  },
];
