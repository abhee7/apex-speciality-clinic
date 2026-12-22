import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/metadata";
import { BlogList } from "./BlogList";

export const metadata = pageMetadata({
  title: "Skin and hair journal",
  description: "Short, practical articles on sun care, acne, eczema, hair shedding, mole checks and preparing for a dermatology visit.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageHero title="The skin journal" text="Short reads on everyday skin and hair care, written in plain language." crumbs={[{ label: "Blog" }]} />
      <section className="section"><div className="container"><BlogList /></div></section>
    </>
  );
}
