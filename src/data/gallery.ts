import type { ImageName } from "./images";

export type GalleryCategory = "clinic" | "care" | "skin";

export type GalleryItem = {
  image: ImageName;
  caption: string;
  category: GalleryCategory;
  /** CSS object-position, when the default crop hides the subject. */
  position?: string;
};

export const galleryCategories: { id: GalleryCategory; name: string }[] = [
  { id: "clinic", name: "Spaces" },
  { id: "care", name: "Care" },
  { id: "skin", name: "Skin and hair" },
];

/** Stock photos. Replace with photos of the clinic, taken with permission. */
export const gallery: GalleryItem[] = [
  { image: "waiting-room", caption: "A bright waiting area with olive tree and seating", category: "clinic", position: "50% 100%" },
  { image: "consultation", caption: "A practitioner talking with a seated patient", category: "care" },
  { image: "portrait-calm", caption: "Woman with a hand resting at her collarbone", category: "skin" },
  { image: "lounge", caption: "A quiet lounge in soft pink light", category: "clinic" },
  { image: "clinical-facial", caption: "A device-led facial treatment in progress", category: "care" },
  { image: "healthy-hair", caption: "Woman with long, healthy hair", category: "skin" },
  { image: "laser-arm", caption: "Laser treatment on an arm, with eye protection", category: "care" },
  { image: "hallway", caption: "A warmly lit corridor with framed art", category: "clinic" },
  { image: "scalp-treatment", caption: "A scalp treatment being given", category: "care" },
  { image: "cream", caption: "Applying moisturiser from an open jar", category: "skin" },
  { image: "peel", caption: "A treatment mask brushed onto the face", category: "care" },
  { image: "morning-routine", caption: "A morning skincare routine at a mirror", category: "skin" },
];

export type Comparison = {
  id: string;
  title: string;
  note: string;
  /** The "after" photo. */
  image: ImageName;
  /** The "before" photo. Without it, the slider is a labelled demo. */
  before?: ImageName;
  position: string;
};

/**
 * DEMO ONLY. Both sides show the same stock photo; the "before" side just has a
 * colour filter so the slider can be tried out. These are not patient results.
 * For a real pair, set `before` and `image` to the two photos. Get written consent first.
 */
export const comparisons: Comparison[] = [
  { id: "c1", title: "Skin tone", note: "Same photo with a colour filter", image: "skin-closeup", position: "60% 40%" },
  { id: "c2", title: "Hair and scalp", note: "Same photo with a colour filter", image: "healthy-hair", position: "50% 30%" },
];

/** True while any pair is still a demo. */
export const hasDemoComparisons = comparisons.some((c) => !c.before);
