import type { ImageName } from "./images";

export type TreatmentCategory = "laser" | "skin" | "injectables" | "hair" | "lesions";

/**
 * Every treatment page. Adding a slug here makes TypeScript ask for its enquiry
 * service in `treatmentServices.ts`, so the appointment form can never send an unmapped choice.
 */
export type TreatmentSlug =
  | "carbon-laser" | "q-switched-laser" | "co2-laser" | "mnrf" | "hifu"
  | "chemical-peel" | "hydrafacial" | "microneedling" | "intimate-peel"
  | "botox" | "dermal-fillers" | "skin-boosters" | "iv-glutathione"
  | "gfc-hair-treatment" | "laser-hair-reduction" | "microblading"
  | "mole-removal" | "rf-ablation" | "cryotherapy" | "steroid-injections";

export type Treatment = {
  slug: TreatmentSlug;
  name: string;
  category: TreatmentCategory;
  /** "placeholder" shows an "Availability to be confirmed" label. */
  status: "placeholder" | "confirmed";
  image: ImageName;
  /** One line for cards. */
  short: string;
  /** Opening paragraph on the treatment page. */
  intro: string;
  uses: string[];
  steps: { title: string; text: string }[];
  /** Quick facts. The doctor sets the details for each patient. */
  facts: { label: string; value: string }[];
  sideEffects: string[];
  care: string[];
  /** Completes the sentence "Tell the doctor first if..." */
  tellDoctor: string[];
  faqs: { q: string; a: string }[];
};

export const categories: { id: TreatmentCategory; name: string; text: string }[] = [
  {
    id: "laser",
    name: "Laser and energy",
    text: "Light, heat and ultrasound treatments for pigment, scars, texture and firmness.",
  },
  {
    id: "skin",
    name: "Peels and facials",
    text: "Treatments that refresh the surface of the skin or prompt it to renew itself.",
  },
  {
    id: "injectables",
    name: "Injectables",
    text: "Treatments given by injection or drip, planned after a medical consultation.",
  },
  {
    id: "hair",
    name: "Hair and brows",
    text: "Care for thinning hair, unwanted hair and sparse eyebrows.",
  },
  {
    id: "lesions",
    name: "Moles, warts and scars",
    text: "Minor procedures for growths and raised scars, after an examination.",
  },
];

/**
 * Content comes from the clinic's "Procedures: Research and Documentation Review"
 * (21 November 2026). The doctor should approve every page before launch.
 */
export const treatments: Treatment[] = [
  /* ---------- Laser and energy ---------- */
  {
    slug: "carbon-laser",
    name: "Carbon laser",
    category: "laser",
    status: "confirmed",
    image: "carbon-mask",
    short: "A carbon layer and laser pass for oily skin, open pores and dullness.",
    intro:
      "Also called a carbon peel or Hollywood peel. A thin layer of liquid carbon settles into the pores, then a Q-switched laser breaks it up, taking oil, dead cells and debris with it.",
    uses: ["Oily skin and acne", "Large pores, blackheads and whiteheads", "Dull skin", "Uneven tone and dark marks", "Fine lines and mild acne scars"],
    steps: [
      { title: "Cleanse and apply", text: "The face is cleansed and covered with a thin layer of liquid carbon." },
      { title: "Let it settle", text: "The carbon dries for 5 to 10 minutes so it can settle into the pores." },
      { title: "Laser pass", text: "The laser moves over the skin and breaks up the carbon." },
      { title: "Cool and soothe", text: "A cooling mask or moisturiser is applied." },
    ],
    facts: [
      { label: "Sessions", value: "3 to 5 for pigmentation, 2 to 4 weeks apart" },
      { label: "Downtime", value: "Redness for a few hours" },
      { label: "Results last", value: "2 to 4 weeks for oil control, 3 to 6 months for pigmentation" },
    ],
    sideEffects: ["Redness or warmth for a few hours", "Mild tingling or stinging during treatment", "Dryness or light peeling for 1 to 2 days", "Rarely: dark or light spots, blistering, burns or a short acne flare"],
    care: ["Avoid the sun for a week before, and stop retinoids, exfoliants and peels 3 to 5 days before", "Use gentle skincare for 2 to 3 days and SPF 50+ every day", "Leave out exfoliants, retinoids and peels for 1 week", "Avoid makeup for 24 hours, and saunas, hot showers and heavy sweating for 24 to 48 hours"],
    tellDoctor: ["You have a skin infection in the area", "You heal poorly or form keloid scars", "You are pregnant"],
    faqs: [
      { q: "How often can I have it?", a: "For acne it is usually repeated every 2 to 4 weeks, and for general upkeep about once a month." },
      { q: "Is one session enough?", a: "You may notice less oil and a fresher look after one session, but the effect is short-term. Pigmentation usually needs a course." },
    ],
  },
  {
    slug: "q-switched-laser",
    name: "Q-switched laser",
    category: "laser",
    status: "confirmed",
    image: "laser-chin",
    short: "Very short laser pulses for pigmentation, dark marks and tattoos.",
    intro:
      "A Q-switched (QS) laser delivers pulses lasting only nanoseconds. They break pigment into tiny pieces that the body clears, with little heating of the skin around it.",
    uses: ["Melasma, freckles, age spots and sunspots", "Dark marks left by acne or inflammation", "Tattoo removal", "Laser toning", "Dark underarms and lips", "Naevus of Ota and some birthmarks"],
    steps: [
      { title: "Assess", text: "Your skin type and the kind of pigment decide the laser settings." },
      { title: "Prepare", text: "The skin is cleansed, numbing cream is used if needed, and you wear protective eyewear." },
      { title: "Treat", text: "The handpiece passes over the area in rapid pulses. It can feel like a rubber band snapping." },
    ],
    facts: [
      { label: "Session", value: "10 to 30 minutes" },
      { label: "Sessions", value: "Pigmentation 2 to 6, toning 3 to 5, tattoos 6 to 12" },
      { label: "Downtime", value: "Redness for a few hours to 2 days" },
      { label: "Results last", value: "Long-term for pigmentation, though it can return. Toning 3 to 6 months" },
    ],
    sideEffects: ["Redness and swelling", "Temporary darkening, more likely in darker skin", "Flaking or peeling", "Less often: light or dark spots, blistering or scarring", "Repeated toning can, in some people, cause small white spots that may be permanent"],
    care: ["Avoid the sun for 2 weeks before, and stop retinoids and exfoliants a few days before", "Use sunscreen and a gentle moisturiser", "Stay out of the sun for at least a week", "Avoid strong acids, hot showers, saunas and heavy sweating at first"],
    tellDoctor: ["You have a skin infection in the area", "You heal poorly or form keloid scars", "You are pregnant", "Your skin is sensitive, as a patch test may be advised"],
    faqs: [
      { q: "Will melasma come back?", a: "It often can. Laser is combined with daily sunscreen and topical treatment to help keep it under control." },
      { q: "Can every tattoo be removed?", a: "Not always completely. Black and dark blue ink usually respond best, while green, yellow and white are harder to clear." },
    ],
  },
  {
    slug: "co2-laser",
    name: "CO2 laser",
    category: "laser",
    status: "confirmed",
    image: "laser-handpiece",
    short: "Resurfacing for scars, lines, stretch marks and uneven texture.",
    intro:
      "A CO2 laser removes fine layers of damaged skin and stimulates new collagen. In fractional mode it treats microscopic columns and leaves healthy skin between them, which helps the area heal faster.",
    uses: ["Acne, surgical, injury and burn scars", "Wrinkles and fine lines", "Sun damage and age spots", "Uneven texture and enlarged pores", "Stretch marks", "Mild skin laxity"],
    steps: [
      { title: "Consultation", text: "Your skin type, healing history and concern are reviewed to see if this laser suits you." },
      { title: "Prepare for 2 weeks", text: "You avoid sun, retinoids, exfoliants and smoking before treatment." },
      { title: "Numb the skin", text: "Numbing cream is applied. Deeper treatment may need a local anaesthetic." },
      { title: "Laser treatment", text: "The laser passes over the area, with depth and strength set for your skin." },
    ],
    facts: [
      { label: "Session", value: "30 to 90 minutes" },
      { label: "Sessions", value: "1 for mild concerns, 2 to 3 for deeper scars or lines" },
      { label: "Downtime", value: "5 to 14 days, with full recovery in 2 to 4 weeks" },
      { label: "Results last", value: "Several years, with maintenance" },
    ],
    sideEffects: ["Redness and swelling, with redness lasting up to 6 weeks in some people", "Peeling, dryness, burning or stinging", "Darkening or lightening of the skin, more common in darker skin tones", "Infection, including cold sores", "Blisters, scabs, acne-like spots or scarring"],
    care: ["Cleanse gently and use the healing ointment as directed", "Avoid direct sun and wear SPF 50+", "Leave out retinol and acids until the skin has fully healed", "Drink plenty of water"],
    tellDoctor: ["You are pregnant or breastfeeding", "You have active acne, an infection or open wounds", "You form keloid scars", "You have taken isotretinoin in the last 6 months", "You get cold sores, take blood thinners, have a weak immune system or have a pacemaker"],
    faqs: [
      { q: "Is it suitable for darker skin?", a: "It needs extra care, because the risk of dark marks is higher. The doctor may suggest gentler fractional settings, preparing the skin first and strict sun protection, or a different treatment." },
      { q: "When can I go back to work?", a: "Many people plan for 5 to 14 days. It depends on how deep the treatment is." },
    ],
  },
  {
    slug: "mnrf",
    name: "MNRF microneedling",
    category: "laser",
    status: "confirmed",
    image: "needling-pen",
    short: "Fine needles with radiofrequency heat for scars, pores and laxity.",
    intro:
      "MNRF combines microneedling with radiofrequency energy. Fine needles deliver controlled heat below the surface, which builds collagen, firms the skin and improves its texture.",
    uses: ["Acne scars, including pitted and boxcar scars", "Fine lines and wrinkles", "Loose skin on the face and neck", "Enlarged pores", "Stretch marks", "Active acne and oily skin"],
    steps: [
      { title: "Assess", text: "The doctor checks your skin and sets a plan for the depth of treatment." },
      { title: "Numb", text: "The area is cleansed and numbing cream is left on for 30 to 45 minutes." },
      { title: "Treat", text: "The device places fine needles and releases energy at the chosen depth." },
      { title: "Soothe", text: "A cooling gel or soothing serum is applied." },
    ],
    facts: [
      { label: "Sessions", value: "3 to 5, 4 to 6 weeks apart" },
      { label: "Downtime", value: "Redness and swelling for 1 to 2 days" },
      { label: "Results last", value: "12 to 18 months" },
    ],
    sideEffects: ["Redness and swelling for up to a couple of days", "Mild discomfort or tingling", "Dryness and flaking", "Bruising and pinpoint bleeding", "Rarely: temporary pigment change, infection, blisters, scabs, acne-like spots or scarring"],
    care: ["Protect your skin strictly from the sun for the first few days", "Avoid retinoids and exfoliants for a few days", "Use a gentle moisturiser and sunscreen", "Wait 24 to 48 hours before wearing makeup"],
    tellDoctor: ["You have a pacemaker or another implanted device", "You have a metal implant in the area", "You have a skin infection, heal poorly or form keloid scars", "You are pregnant"],
    faqs: [
      { q: "When will I see results?", a: "Gradually. Skin keeps improving for 3 to 6 months after a session as new collagen forms." },
      { q: "How is it different from microneedling?", a: "Standard microneedling uses needles alone. MNRF adds radiofrequency heat below the surface, which also helps to firm the skin." },
    ],
  },
  {
    slug: "hifu",
    name: "HIFU skin tightening",
    category: "laser",
    status: "confirmed",
    image: "facial-device",
    short: "Focused ultrasound to firm the face, jawline and neck without surgery.",
    intro:
      "High-intensity focused ultrasound (HIFU) sends energy to the deeper support layer of the face, where it stimulates collagen. It works best for mild to moderate looseness.",
    uses: ["Mild to moderate skin laxity", "Jawline contour and double chin", "Brow and forehead", "Cheeks and smile lines", "Neck"],
    steps: [
      { title: "Consultation", text: "The doctor checks that HIFU suits you and what result is realistic." },
      { title: "Prepare", text: "The skin is cleaned, numbing cream is used if needed, and ultrasound gel is applied." },
      { title: "Treat", text: "The handheld device moves over the area. You may feel heat or tingling." },
      { title: "Soothe", text: "A cooling mask or serum is applied." },
    ],
    facts: [
      { label: "Session", value: "30 to 90 minutes" },
      { label: "Sessions", value: "1 for mild laxity, 2 to 3 for deeper sagging" },
      { label: "Downtime", value: "Usually none" },
      { label: "Results last", value: "6 months to 1 year" },
    ],
    sideEffects: ["Redness or mild swelling for a few hours", "Tingling or tenderness for a few days", "Slight bruising or numbness", "Mild muscle soreness", "Rarely: welts, burns or temporary nerve irritation"],
    care: ["Avoid the sun for a few days before, and stop retinoids and exfoliants 3 to 5 days before", "Avoid the sun for at least a week afterwards and use SPF 50+", "Leave out retinoids, acids and exfoliants for 3 to 5 days", "Avoid makeup for 24 hours, and hot showers, saunas and hard workouts for 48 hours"],
    tellDoctor: ["You are pregnant", "You have open wounds, an infection or severe acne in the area", "You have an implanted electronic device", "You have a metal implant in the treatment area"],
    faqs: [
      { q: "When will I see a change?", a: "Results build over 2 to 3 months as new collagen forms." },
      { q: "Can it replace a facelift?", a: "No. It is a non-surgical option for mild to moderate looseness. If sagging is heavy, the change is likely to be modest." },
    ],
  },

  /* ---------- Peels and facials ---------- */
  {
    slug: "chemical-peel",
    name: "Chemical peel",
    category: "skin",
    status: "confirmed",
    image: "peel",
    short: "A controlled peel for acne marks, dark spots, tanning and dull skin.",
    intro:
      "A chemical solution is applied to remove damaged outer layers of skin. The type and depth of peel are chosen after your skin has been examined.",
    uses: ["Acne and acne scars", "Pigmentation, dark spots and tanning", "Uneven skin tone", "Fine lines and wrinkles", "Dull, tired skin"],
    steps: [
      { title: "Choose the peel", text: "Your skin is examined to pick the right solution, such as glycolic, salicylic or lactic acid, or TCA." },
      { title: "Cleanse and apply", text: "The skin is cleansed and the peel is left on for a few minutes, depending on its strength." },
      { title: "Remove", text: "The peel is neutralised or wiped off." },
      { title: "Protect", text: "Moisturiser and sunscreen are applied." },
    ],
    facts: [
      { label: "Session", value: "20 to 40 minutes" },
      { label: "Sessions", value: "Usually 3 to 6, spaced weeks apart" },
      { label: "Downtime", value: "1 to 2 days for superficial peels, a week or more if deeper" },
      { label: "Results last", value: "Long-lasting with maintenance, not permanent" },
    ],
    sideEffects: ["Temporary redness or mild swelling", "Mild burning or tingling", "Dryness and flaking", "More sensitivity to sunlight", "Rarely, with deeper peels: infection, scarring or darkening"],
    care: ["Avoid the sun and use a broad-spectrum sunscreen every day", "Keep the skin moisturised", "Don't pick or scratch peeling skin", "Avoid makeup for 24 hours, and waxing, threading and harsh treatments for a week"],
    tellDoctor: ["You are pregnant or breastfeeding", "You get cold sores", "You are allergic to aspirin", "You have used retinol in the past 2 weeks", "You have recently tanned, or your skin is irritated or broken"],
    faqs: [
      { q: "Will my skin peel a lot?", a: "Superficial peels usually cause light flaking for a day or two. Deeper peels take longer to heal." },
      { q: "Are peels safe for darker skin?", a: "Superficial peels are generally preferred, as deeper ones carry a higher risk of dark marks. Preparing the skin first and using sunscreen lower that risk." },
    ],
  },
  {
    slug: "hydrafacial",
    name: "Hydrafacial",
    category: "skin",
    status: "confirmed",
    image: "clinical-facial",
    short: "Cleansing, extraction and hydration in one visit, with three options.",
    intro:
      "A multi-step facial that cleanses, exfoliates, clears pores with gentle suction and infuses hydrating serums. You can choose from Gold Flake, Pumpkin Peel and Snail Mucin versions.",
    uses: ["Gold Flake: dull, dry or tired skin", "Pumpkin Peel: congestion, oily skin, large pores and rough texture", "Snail Mucin: hydration, elasticity and radiance"],
    steps: [
      { title: "Cleanse and exfoliate", text: "Surface oil and dead skin are removed." },
      { title: "Loosen and extract", text: "A mild acid loosens debris, then suction clears blackheads and oil." },
      { title: "Hydrate", text: "Serums with ingredients such as hyaluronic acid, peptides and antioxidants are infused." },
      { title: "Your chosen finish", text: "This is the gold serum or mask, the pumpkin enzyme peel or the snail mucin serum, followed by moisturiser and sunscreen." },
    ],
    facts: [
      { label: "Session", value: "45 to 60 minutes for Gold Flake" },
      { label: "Sessions", value: "Every 4 to 6 weeks" },
      { label: "Downtime", value: "Usually none" },
      { label: "Results last", value: "2 to 4 weeks for Pumpkin Peel" },
    ],
    sideEffects: ["Mild redness, tingling or tightness for a few hours", "Pumpkin Peel: slight dryness or peeling, sun sensitivity and temporary breakouts", "Snail Mucin: an allergic reaction, especially with a snail or shellfish allergy", "Rarely: an allergic reaction to a serum"],
    care: ["Avoid bleaching, threading and waxing for 24 to 48 hours before and after", "Leave out retinol, exfoliants and vitamin C for several days before and after, as advised", "Avoid makeup, hot water on the face and hard exercise for 24 hours", "Drink plenty of water and apply SPF before going out"],
    tellDoctor: ["You are allergic to snails or shellfish", "You have reacted to a skincare product before", "Your skin is very sensitive or inflamed"],
    faqs: [
      { q: "Which version should I choose?", a: "It depends on your skin. Pumpkin Peel suits congested or oily skin, while Gold Flake and Snail Mucin are aimed at dryness and dullness. The clinic can advise you on the day." },
      { q: "Do I need a patch test?", a: "One is recommended before Snail Mucin if your skin is sensitive or you have known allergies." },
    ],
  },
  {
    slug: "microneedling",
    name: "Microneedling",
    category: "skin",
    status: "confirmed",
    image: "microneedling",
    short: "Tiny controlled punctures that prompt new collagen in scarred skin.",
    intro:
      "Also called collagen induction therapy. Fine needles make tiny, controlled injuries in the skin, which start healing and the growth of new collagen and elastin.",
    uses: ["Acne scars", "Fine lines and wrinkles", "Stretch marks", "Dark marks and uneven tone", "Enlarged pores", "Pattern hair loss"],
    steps: [
      { title: "Assess", text: "The doctor checks your skin and what you'd like to treat." },
      { title: "Numb", text: "Numbing cream is left on for 45 minutes to 1 hour, then the skin is cleaned." },
      { title: "Treat", text: "The device moves across the skin to make tiny channels." },
      { title: "Finish", text: "A serum or gel is applied and your aftercare is explained." },
    ],
    facts: [
      { label: "Session", value: "30 to 60 minutes, plus numbing time" },
      { label: "Sessions", value: "3 to 6, 4 to 6 weeks apart" },
      { label: "Downtime", value: "Redness up to 48 hours, light crusts for 2 to 3 days" },
      { label: "Results last", value: "Several months to a year" },
    ],
    sideEffects: ["Redness and swelling, like mild sunburn", "Tiny bleeding points", "Dryness, flaking or crusting", "Minor bruising", "Rarely: infection, or dark or light patches"],
    care: ["Use sunscreen and moisturiser", "Follow the skincare routine the doctor gives you", "Contact the clinic if redness or soreness gets worse"],
    tellDoctor: ["You have active acne or a skin infection", "You have eczema or psoriasis in the area", "You form keloid scars", "You are pregnant or breastfeeding"],
    faqs: [
      { q: "Does it hurt?", a: "Numbing cream is used first. Most people feel pressure or a prickling sensation." },
      { q: "Can it remove acne scars?", a: "It can soften them over a course of sessions, but it rarely removes them completely." },
    ],
  },
  {
    slug: "intimate-peel",
    name: "Intimate peel",
    category: "skin",
    status: "confirmed",
    image: "gentle-care",
    short: "A gentle, private peel for darkening in the underarms and groin.",
    intro:
      "A three-step peel for darkened skin in sensitive outer areas. Darkening here often has a cause, such as friction, shaving, a fungal infection or a hormonal condition, so an examination comes first.",
    uses: ["Underarms", "Groin", "External intimate area"],
    steps: [
      { title: "Private consultation", text: "The doctor looks for a cause that needs its own treatment and answers your questions." },
      { title: "Patch test", text: "A small area is tested first to check how your skin reacts." },
      { title: "Three-step peel", text: "Mild acid solutions, including lactic acid, are applied one after another. The last one also contains vitamin C and cysteamine." },
    ],
    facts: [
      { label: "Sessions", value: "Planned at your consultation" },
      { label: "Downtime", value: "Discussed at your consultation" },
    ],
    sideEffects: ["Irritation or stinging", "Redness, dryness or peeling, as with other peels", "An unwanted skin reaction"],
    care: ["Watch the area for irritation", "Contact the clinic if discomfort continues", "Follow the doctor's advice on shaving and products"],
    tellDoctor: ["You are pregnant or breastfeeding", "You have herpes, or irritated or broken skin", "You are allergic to aspirin", "You have used retinol on the area in the past 2 weeks"],
    faqs: [
      { q: "Can I ask for a chaperone?", a: "You can ask for one when you book, or at any point during your visit." },
      { q: "Will the darkening come back?", a: "It can, especially if the cause is still there. Treating the cause first gives better and longer-lasting results." },
    ],
  },

  /* ---------- Injectables ---------- */
  {
    slug: "botox",
    name: "Botox",
    category: "injectables",
    status: "confirmed",
    image: "facial-exam",
    short: "Small injections that relax the muscles behind expression lines.",
    intro:
      "Botulinum toxin type A is injected into chosen muscles to relax them for a few months. This softens lines caused by movement, and it also has several medical uses.",
    uses: ["Forehead lines, frown lines and crow's feet", "Bunny lines, smoker's lines and chin dimpling", "Lip flip", "Jawline slimming", "Teeth grinding and chronic migraine", "Excessive sweating"],
    steps: [
      { title: "Consultation", text: "The doctor assesses your facial muscles and talks through your goals." },
      { title: "Prepare", text: "The area is cleaned, and numbing cream is applied if needed." },
      { title: "Inject", text: "A fine needle places small amounts into the chosen muscles." },
      { title: "Aftercare", text: "You get clear instructions before you leave." },
    ],
    facts: [
      { label: "Session", value: "10 to 30 minutes" },
      { label: "Sessions", value: "1, repeated every 3 to 6 months" },
      { label: "Downtime", value: "Usually none" },
      { label: "Results last", value: "3 to 6 months" },
    ],
    sideEffects: ["Mild swelling, redness or bruising", "Temporary headache or flu-like symptoms", "Rarely: a drooping eyelid, uneven result or double vision", "Rarely: an uneven smile, difficulty chewing, infection or allergic reaction"],
    care: ["Don't rub or massage the area for 24 hours", "Stay upright for at least 4 hours", "Avoid hard exercise and alcohol for 24 hours", "Wait a few hours before applying makeup"],
    tellDoctor: ["You are pregnant or breastfeeding", "You have a nerve or muscle condition, such as myasthenia gravis", "You have an infection in the area or a known allergy to the product", "You take blood thinners, anti-inflammatory medicines, steroids or antibiotics"],
    faqs: [
      { q: "When does it start to work?", a: "Usually within 3 to 7 days, with the full effect at about 14 days." },
      { q: "Is every use officially approved?", a: "No. Some common uses, such as jawline slimming and the lip flip, are off-label. The doctor should tell you if this applies to your treatment." },
    ],
  },
  {
    slug: "dermal-fillers",
    name: "Dermal fillers",
    category: "injectables",
    status: "confirmed",
    image: "lip-filler",
    short: "Gel injections to restore volume, soften folds or shape the lips.",
    intro:
      "Fillers are gels placed under the skin to restore lost volume, smooth folds or refine facial contours. Hyaluronic acid is the most common type, and it can be dissolved if needed.",
    uses: ["Facial lines, wrinkles and folds", "Lip enhancement", "Cheek and jawline shape", "Hollow areas and volume loss", "Depressed scars"],
    steps: [
      { title: "Consultation", text: "Your skin, facial structure, goals and medical history are reviewed. Photos may be taken." },
      { title: "Prepare", text: "The area is cleaned and numbed." },
      { title: "Inject", text: "The filler is placed slowly, in layers, with a fine needle or blunt cannula." },
      { title: "Shape and cool", text: "The area may be gently shaped, and ice packs are applied." },
    ],
    facts: [
      { label: "Session", value: "A few minutes to 1 hour" },
      { label: "Sessions", value: "Usually 1, with touch-ups" },
      { label: "Downtime", value: "Swelling or bruising for a few days to a week" },
      { label: "Results last", value: "6 to 12 months for hyaluronic acid" },
    ],
    sideEffects: ["Swelling, bruising, redness, pain or itching", "Lumps, unevenness or movement of the filler", "Infection or allergic reaction", "Rare but serious: a blocked blood vessel, which can damage skin or cause loss of vision", "Rarely: long-term lumps from an immune reaction"],
    care: ["Avoid the sun and strong heat, such as saunas", "Don't press or massage the area", "Avoid hard exercise straight after treatment", "Contact the clinic at once if you have worsening pain or swelling, or unusual skin colour. Get emergency care for any change in vision"],
    tellDoctor: ["You are pregnant or breastfeeding", "You are allergic to any filler ingredient", "You have a bleeding disorder or take blood thinners", "You have an infection or skin condition near the area"],
    faqs: [
      { q: "Can fillers be reversed?", a: "Hyaluronic acid fillers can be dissolved with an enzyme called hyaluronidase. Other types can't be reversed in this way." },
      { q: "How are fillers different from Botox?", a: "Fillers add volume under the skin. Botox relaxes muscles to soften lines caused by movement." },
    ],
  },
  {
    slug: "skin-boosters",
    name: "Skin boosters",
    category: "injectables",
    status: "confirmed",
    image: "cheek-injection",
    short: "Fine injections for hydration and smoother skin, without added volume.",
    intro:
      "Skin boosters deliver ingredients such as hyaluronic acid into the skin to improve hydration, smoothness and elasticity. Unlike fillers, they don't add volume.",
    uses: ["Dull or dehydrated skin", "Fine lines and early signs of ageing", "Uneven texture", "Restylane: face, neck, chest and hands", "Skinvive: cheeks and lower face", "Profhilo: firmness on the face and neck"],
    steps: [
      { title: "Consultation", text: "Your skin is assessed and a suitable product is chosen." },
      { title: "Prepare", text: "The skin is cleansed, and numbing cream is used if needed." },
      { title: "Inject", text: "The booster is placed with small, precise injections." },
    ],
    facts: [
      { label: "Sessions", value: "Depends on the product" },
      { label: "Downtime", value: "Minimal" },
      { label: "Results last", value: "Not permanent, maintenance needed" },
    ],
    sideEffects: ["Small bumps at the injection points for a day or two", "Redness, swelling and bruising", "Rarely: the serious risks linked to fillers, including a blocked blood vessel"],
    care: ["Keep the area clean, and don't rub or massage it", "Use gentle skincare and a broad-spectrum sunscreen", "Avoid hard exercise, saunas and strong heat for 24 to 48 hours", "Contact the clinic at once if pain or swelling gets worse or the skin changes colour"],
    tellDoctor: ["You are pregnant or breastfeeding", "You are allergic to hyaluronic acid products or local anaesthetic", "You have a bleeding disorder or take blood thinners", "You have an infection or skin condition near the area"],
    faqs: [
      { q: "Will my face look fuller?", a: "Skin boosters are designed to improve skin quality and don't add volume in the way fillers do." },
      { q: "Which product is right for me?", a: "It depends on the area and your goal. The doctor will explain the options that are available and suitable." },
    ],
  },
  {
    slug: "iv-glutathione",
    name: "IV glutathione",
    category: "injectables",
    status: "confirmed",
    image: "drip-line",
    short: "An antioxidant drip that needs a careful talk about limits and risks.",
    intro:
      "Glutathione is an antioxidant found naturally in the body. Some people ask for it as a drip for pigmentation. Evidence for this is limited, and any effect tends to be modest and temporary, so a full medical discussion comes first.",
    uses: ["Uneven tone and dark spots", "Melasma, alongside standard care", "Dull skin"],
    steps: [
      { title: "Medical consultation", text: "Your history, medicines and goals are reviewed, along with other options that have stronger evidence." },
      { title: "Drip", text: "A small tube is placed in a vein in the arm. Glutathione, often with vitamin C, is given while you rest." },
      { title: "Finish", text: "The tube is removed. Tell the team straight away if you feel unwell at any point." },
    ],
    facts: [
      { label: "Session", value: "15 to 30 minutes" },
      { label: "Sessions", value: "Decided by the doctor" },
      { label: "Downtime", value: "Usually none" },
      { label: "Results last", value: "2 to 6 months, if there is a response" },
    ],
    sideEffects: ["Dizziness or lightheadedness", "Nausea or an upset stomach", "Sensitivity to sunlight", "Rare but serious: an allergic reaction with itching, swelling or difficulty breathing", "Rarely: kidney or liver strain at high doses, low zinc or menstrual changes"],
    care: ["Drink plenty of water before and after", "Use SPF 50+ every day", "Avoid smoking and alcohol", "Get emergency help for swelling or trouble breathing"],
    tellDoctor: ["You are pregnant or breastfeeding", "You have a kidney or liver condition", "You have ever had a serious allergic reaction", "You take any medicines or supplements"],
    faqs: [
      { q: "Is it approved for lightening skin?", a: "The US FDA has warned about injectable skin-lightening products, including glutathione, and has not approved them for this use. Ask the doctor about the current position in India." },
      { q: "Are there other options for pigmentation?", a: "Yes. Daily sunscreen and topical treatment usually come first, and peels or laser may also be considered." },
    ],
  },

  /* ---------- Hair and brows ---------- */
  {
    slug: "gfc-hair-treatment",
    name: "GFC hair treatment",
    category: "hair",
    status: "confirmed",
    image: "scalp-treatment",
    short: "Growth factors from your own blood, for thinning hair and hair fall.",
    intro:
      "Growth factor concentrate (GFC) is prepared from a small sample of your own blood and injected into thinning areas of the scalp to stimulate the hair follicles.",
    uses: ["Hair thinning and hair fall", "Male and female pattern hair loss", "Early-stage baldness", "Mild alopecia areata", "Maintenance after a hair transplant"],
    steps: [
      { title: "Consultation", text: "Your scalp and pattern of hair loss are assessed." },
      { title: "Blood sample", text: "About 8 to 16 ml of blood is taken from your arm." },
      { title: "Prepare", text: "The sample is processed to separate the growth factors." },
      { title: "Inject", text: "The concentrate is injected into thinning areas with fine needles." },
    ],
    facts: [
      { label: "Sessions", value: "3 to 4 if mild, 4 to 6 if moderate, a month apart" },
      { label: "Downtime", value: "Usually none" },
      { label: "Results last", value: "12 to 18 months with maintenance" },
    ],
    sideEffects: ["Mild redness and swelling for a few hours", "Slight pain or tenderness", "Temporary itching or dryness", "Temporary shedding before new growth", "Rarely: bruising, headache or dizziness"],
    care: ["Ask the doctor before stopping any blood-thinning medicine", "Come with washed hair and no oil", "Don't wash your hair for 24 hours, and avoid oils, serums and harsh shampoos for 3 to 5 days", "Avoid direct sun, smoking and alcohol for 48 hours, and wait a week before colouring"],
    tellDoctor: ["You are pregnant or breastfeeding", "You have a platelet or bleeding disorder, or take blood thinners", "You have a scalp infection", "You have cancer or are having chemotherapy", "You have diabetes or an autoimmune disease"],
    faqs: [
      { q: "How is GFC different from PRP?", a: "PRP injects the platelets themselves. With GFC, the platelets release their growth factors first and these are injected. There is less research on GFC than on PRP." },
      { q: "Do I still need other treatment?", a: "Often, yes. Results are usually better alongside medical treatment such as minoxidil." },
    ],
  },
  {
    slug: "laser-hair-reduction",
    name: "Laser hair reduction",
    category: "hair",
    status: "confirmed",
    image: "laser-arm",
    short: "Diode laser for long-term reduction of unwanted face and body hair.",
    intro:
      "A diode laser targets the pigment in hair, heating and damaging the follicle so that less hair grows back. It gives long-term reduction, but doesn't remove every hair for life.",
    uses: ["Unwanted facial and body hair", "Excess hair linked to PCOS", "Ingrown hairs and razor bumps", "Beard shaping", "Underarms, bikini, arms, legs, back and chest"],
    steps: [
      { title: "Consultation", text: "Skin type, hair colour and thickness are checked to set the laser." },
      { title: "Shave", text: "The area is shaved 12 to 24 hours before your session." },
      { title: "Treat", text: "The laser sends pulses to the follicles through a cooled tip." },
      { title: "Soothe", text: "A calming gel or aloe vera is applied." },
    ],
    facts: [
      { label: "Session", value: "5 to 60 minutes, depending on the area" },
      { label: "Sessions", value: "6 to 8 for the face, underarms and bikini, 6 to 10 for limbs, 8 to 12 for the back and chest" },
      { label: "Downtime", value: "Redness for a few hours" },
      { label: "Results last", value: "Years, with a touch-up about once a year" },
    ],
    sideEffects: ["Redness, mild swelling, tingling or warmth for a few hours", "Hairs shedding over 1 to 3 weeks, which can look like regrowth", "Rarely: dark or light spots, burns, blisters, infection, acne-like spots or scarring", "Very rarely: more hair growth in or around the area"],
    care: ["Avoid waxing, plucking and threading for 4 weeks before and between sessions. Shaving is fine", "Avoid sun and tanning for 2 weeks before", "Use SPF 50+ every day, and ice packs for discomfort", "Avoid hot showers, saunas and heavy workouts for 24 to 48 hours, and exfoliants for a week"],
    tellDoctor: ["You have a skin infection in the area", "You heal poorly or form keloid scars", "You are pregnant", "You have PCOS or another hormonal condition"],
    faqs: [
      { q: "Is the result permanent?", a: "It is a long-term reduction. Completely hair-free skin isn't a realistic promise, and most people need an occasional touch-up." },
      { q: "Does it work on all hair?", a: "It works best on dark, coarse hair. It doesn't work on white, grey or very fine light hair." },
    ],
  },
  {
    slug: "microblading",
    name: "Microblading",
    category: "hair",
    status: "confirmed",
    image: "brow-closeup",
    short: "Fine, hair-like pigment strokes for thin, sparse or uneven eyebrows.",
    intro:
      "Microblading is a semi-permanent cosmetic tattoo for the eyebrows. A handheld tool places pigment in the upper layers of the skin as fine strokes that look like hair.",
    uses: ["Thin, sparse or uneven eyebrows", "Defining your natural brow shape", "Eyebrow hair lost through ageing or over-plucking", "Low-maintenance brows"],
    steps: [
      { title: "Consultation", text: "You agree the shape and colour. A patch test may be done." },
      { title: "Map the brows", text: "The shape is drawn with a pencil so you can see it first." },
      { title: "Numb and treat", text: "Numbing cream is applied, then fine strokes of pigment are placed." },
      { title: "Finish", text: "Extra pigment is wiped away and a soothing balm is applied." },
    ],
    facts: [
      { label: "Session", value: "1.5 to 2.5 hours" },
      { label: "Sessions", value: "2, with a touch-up after about 4 to 6 weeks" },
      { label: "Downtime", value: "Keep brows dry for 7 to 10 days. Full healing takes 4 to 6 weeks" },
      { label: "Results last", value: "12 to 24 months, or 6 to 12 on oily skin" },
    ],
    sideEffects: ["Redness and swelling, usually gone within 24 hours", "Itching, flaking and mild scabbing", "Uneven healing or fast fading", "Rarely: infection, or an allergic reaction to pigment or numbing cream"],
    care: ["Avoid alcohol and caffeine for 24 hours before, and retinol and peels for a week before", "Keep brows dry for 7 to 10 days, with no swimming, steam or heavy sweating", "Avoid makeup on the brows for at least 10 days", "Use the healing ointment, and don't pick or rub scabs"],
    tellDoctor: ["You are pregnant or breastfeeding", "You get cold sores", "You form keloid scars or have a skin condition near the brows", "You take blood thinners", "You have recently tanned or used retinol in the past 2 weeks"],
    faqs: [
      { q: "Why do my brows look so dark at first?", a: "That is normal. They usually lighten by 30 to 40 per cent as they heal." },
      { q: "Can it fill large bald patches?", a: "It isn't suitable for large bald patches. The doctor can check why the hair was lost and suggest other options." },
    ],
  },

  /* ---------- Moles, warts and scars ---------- */
  {
    slug: "mole-removal",
    name: "Mole removal",
    category: "lesions",
    status: "confirmed",
    image: "skin-check",
    short: "A minor procedure for moles that are changing, irritated or unwanted.",
    intro:
      "Most moles are harmless. They may be removed because they look suspicious, catch on clothing or bother you. The doctor examines the mole first and chooses the safest method.",
    uses: ["A mole that has changed in size, shape or colour", "Irritation from clothing or jewellery", "A mole in a visible place", "Testing a mole when its nature is uncertain"],
    steps: [
      { title: "Examine and clean", text: "The mole is checked and the skin is sterilised." },
      { title: "Numb", text: "A local anaesthetic is injected." },
      { title: "Remove", text: "The mole is shaved off, cut out with stitches or taken with a small punch tool." },
      { title: "Dress and test", text: "The wound is closed if needed. Suspicious moles are sent to a laboratory." },
    ],
    facts: [
      { label: "Session", value: "A short outpatient procedure" },
      { label: "Sessions", value: "1" },
      { label: "Downtime", value: "The wound heals in 2 to 4 weeks" },
      { label: "Results last", value: "Permanent, though a mole can rarely regrow" },
    ],
    sideEffects: ["Mild pain or tenderness", "Minor bleeding", "Infection", "A scar, which may be permanent or raised", "Regrowth if the mole is not fully removed"],
    care: ["Follow the wound care instructions you are given", "Use simple pain relief if you are sore", "Come back to have any stitches removed", "Contact the clinic if you notice bleeding, pus or spreading redness"],
    tellDoctor: ["The mole is changing, bleeding or itching", "You take blood thinners or have a bleeding disorder", "You form keloid scars", "You have reacted to a local anaesthetic"],
    faqs: [
      { q: "Which moles should be checked quickly?", a: "Have a mole examined soon if it is asymmetrical, has an uneven border or several colours, is wider than 6 mm, or is changing." },
      { q: "Can a laser remove any mole?", a: "No. Laser and radiofrequency destroy the tissue, so nothing is left to test. A suspicious mole should be cut out and sent to a laboratory." },
    ],
  },
  {
    slug: "rf-ablation",
    name: "RF ablation",
    category: "lesions",
    status: "confirmed",
    image: "neck-spots",
    short: "Precise radiofrequency removal of skin tags, warts and small growths.",
    intro:
      "Radiofrequency (RF) ablation uses heat from a very fine electrode to remove small, harmless growths on the surface of the skin, with little bleeding.",
    uses: ["Skin tags", "Warts", "Harmless moles, after examination", "Enlarged oil glands (sebaceous hyperplasia)"],
    steps: [
      { title: "Examine", text: "The doctor checks that the growth is harmless. A biopsy may come first if there is any doubt." },
      { title: "Numb", text: "Numbing cream is left on for 45 minutes to 1 hour, then the skin is cleaned." },
      { title: "Treat", text: "The fine tip touches the growth in one or more passes." },
      { title: "Protect", text: "An antibiotic cream or serum is applied." },
    ],
    facts: [
      { label: "Session", value: "30 to 60 minutes" },
      { label: "Sessions", value: "Usually 1" },
      { label: "Downtime", value: "Heals in 7 to 14 days" },
      { label: "Results last", value: "Treated growths are usually removed for good, but new ones can form" },
    ],
    sideEffects: ["Redness and mild swelling for up to 2 days", "Heat or mild discomfort", "Dryness or flaking", "Temporary numbness", "Less often: burns, blistering, dark marks, infection or scarring"],
    care: ["Avoid the sun for 1 to 2 weeks before, and stop retinoids and peels a few days before", "Use a soothing moisturiser and avoid harsh skincare for a week", "Avoid the sun for 7 to 14 days and use SPF 50+", "Avoid heavy sweating, exercise and saunas for 24 to 48 hours"],
    tellDoctor: ["You are pregnant or breastfeeding", "The growth is changing, bleeding or uneven in colour", "You form keloid scars", "You have a pacemaker or another implanted device"],
    faqs: [
      { q: "Will it leave a mark?", a: "A dark mark can appear after healing, more often in darker skin. Sun protection lowers the risk, and most marks fade with time." },
      { q: "Is this the same as MNRF?", a: "No. RF ablation removes small growths. MNRF uses needles and radiofrequency to improve scars and firmness." },
    ],
  },
  {
    slug: "cryotherapy",
    name: "Cryotherapy",
    category: "lesions",
    status: "confirmed",
    image: "consultation",
    short: "Freezing treatment for warts, skin tags and other small growths.",
    intro:
      "Cryotherapy uses extreme cold, usually liquid nitrogen, to freeze and destroy unwanted tissue. A scab forms and falls off as the skin heals.",
    uses: ["Warts", "Skin tags", "Molluscum contagiosum", "Age spots and seborrhoeic keratoses", "Some precancerous spots, after assessment"],
    steps: [
      { title: "Consultation", text: "The doctor examines the growth and explains the benefits, risks and alternatives." },
      { title: "Freeze", text: "Liquid nitrogen is applied. An anaesthetic isn't usually needed." },
      { title: "Heal", text: "The area may turn red and blister, then form a scab that falls off within a few weeks." },
    ],
    facts: [
      { label: "Sessions", value: "1 for some growths, several for warts" },
      { label: "Downtime", value: "Heals in 1 to 3 weeks" },
      { label: "Results last", value: "Months to years" },
    ],
    sideEffects: ["Pain, stinging, redness, swelling or blistering", "Light or dark patches, especially in darker skin, which can be lasting", "Scarring", "Infection if a blister isn't cared for", "Rarely: a cold burn or nerve damage"],
    care: ["Keep the area clean", "Don't pick the scab", "Protect the new skin from the sun", "Avoid irritants. A soothing cream may help"],
    tellDoctor: ["Cold gives you hives or a rash", "You have Raynaud's disease", "You have cryoglobulinaemia or another blood disorder", "You are pregnant"],
    faqs: [
      { q: "How many sessions will a wart need?", a: "Often several, spaced a few weeks apart. Some smaller growths clear after one." },
      { q: "Is there another option?", a: "Yes. Radiofrequency or laser may suit some growths. The doctor can compare them with you." },
    ],
  },
  {
    slug: "steroid-injections",
    name: "Steroid injections",
    category: "lesions",
    status: "confirmed",
    image: "syringe",
    short: "Medicine placed directly into keloids, bald patches or inflamed cysts.",
    intro:
      "A corticosteroid called triamcinolone (Kenacort) is injected directly into the affected skin. The medicine works where it is needed, with little effect on the rest of the body.",
    uses: ["Keloids and raised scars", "Patchy hair loss (alopecia areata)", "Inflamed acne cysts", "Localised psoriasis and thickened, itchy skin", "Granuloma annulare and discoid lupus"],
    steps: [
      { title: "Assess", text: "The doctor confirms the diagnosis and whether an injection is suitable." },
      { title: "Clean and inject", text: "The area is cleaned and the medicine is placed into the skin with a fine needle." },
      { title: "Review", text: "Progress is checked before each further session." },
    ],
    facts: [
      { label: "Sessions", value: "Several, every 4 to 8 weeks" },
      { label: "Downtime", value: "Brief swelling, redness or discomfort" },
      { label: "Results last", value: "Varies with the condition" },
    ],
    sideEffects: ["Pain, bleeding or bruising", "Thinning of the skin or a small dent", "Light or dark patches, or small visible blood vessels", "Infection", "Rarely: effects on the whole body with large or repeated doses, or a serious allergic reaction"],
    care: ["Follow the doctor's instructions and take any medicine prescribed", "Keep your follow-up visits, as more than one session is usually needed", "Contact the clinic if you notice increasing pain, redness or pus"],
    tellDoctor: ["You have a skin infection in the area", "You are allergic to triamcinolone", "You have diabetes or high blood pressure that isn't well controlled", "You have any other infection", "You are pregnant or breastfeeding"],
    faqs: [
      { q: "Will a keloid come back?", a: "It can. Keloids commonly return, so long-term follow-up is part of the plan." },
      { q: "Are the skin changes permanent?", a: "Thinning and light patches often improve over months, but some can be permanent." },
    ],
  },
];

/** Treatments shown on the homepage and in the footer, in this order. */
export const featuredSlugs = [
  "botox",
  "dermal-fillers",
  "chemical-peel",
  "laser-hair-reduction",
  "hydrafacial",
  "gfc-hair-treatment",
  "mole-removal",
];

export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);

export const featuredTreatments = featuredSlugs
  .map(getTreatment)
  .filter((t): t is Treatment => Boolean(t));

/** Other treatments to suggest, same category first. */
export const relatedTreatments = (current: Treatment, count = 3) =>
  treatments
    .filter((t) => t.slug !== current.slug)
    .sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category))
    .slice(0, count);
