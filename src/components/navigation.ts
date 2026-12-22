import { categories, treatments } from "@/data/treatments";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/treatments", label: "Treatments" },
  { href: "/doctors", label: "Doctor" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const treatmentGroups = categories.map((c) => ({
  ...c,
  items: treatments.filter((t) => t.category === c.id).map(({ slug, name }) => ({ slug, name })),
}));

export const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
