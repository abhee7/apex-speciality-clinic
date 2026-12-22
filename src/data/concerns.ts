import { images, type ImageAsset } from "./images";
import { getTreatment } from "./treatments";

/**
 * Homepage "What would you like help with?" choices. Only link a treatment whose
 * own page lists the concern under `uses` in treatments.ts.
 */
const choices: { id: string; name: string; slugs: string[] }[] = [
  { id: "pigmentation", name: "Pigmentation", slugs: ["q-switched-laser", "chemical-peel", "carbon-laser"] },
  { id: "acne-scars", name: "Acne scars", slugs: ["mnrf", "co2-laser", "microneedling"] },
  { id: "hair-fall", name: "Hair fall", slugs: ["gfc-hair-treatment", "microneedling", "steroid-injections"] },
  { id: "unwanted-hair", name: "Unwanted hair", slugs: ["laser-hair-reduction"] },
  { id: "lines", name: "Lines and loose skin", slugs: ["botox", "dermal-fillers", "hifu"] },
  { id: "dull-skin", name: "Dull or dry skin", slugs: ["hydrafacial", "skin-boosters", "chemical-peel"] },
  { id: "growths", name: "Moles, warts and tags", slugs: ["mole-removal", "rf-ablation", "cryotherapy"] },
];

export type Concern = {
  id: string;
  name: string;
  treatments: { slug: string; name: string; short: string; downtime: string; srcSet: string }[];
};

/** Only the few fields the finder needs, so the full treatment text isn't sent to the browser. */
export const concerns: Concern[] = choices.map(({ slugs, ...c }) => ({
  ...c,
  treatments: slugs.map((slug) => {
    const t = getTreatment(slug);
    if (!t) throw new Error(`concerns.ts: no treatment called "${slug}"`);
    const photo: ImageAsset = images[t.image];
    return {
      slug, name: t.name, short: t.short,
      downtime: t.facts.find((f) => f.label === "Downtime")?.value ?? "",
      srcSet: photo.widths.filter((w) => w <= 960).map((w) => `/images/${t.image}-${w}.webp ${w}w`).join(", "),
    };
  }),
}));
