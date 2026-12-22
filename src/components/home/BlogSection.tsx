import { blogs } from "@/data/blogs";
import { BlogCard } from "../BlogCard";
import { ButtonLink } from "../ButtonLink";
import { SectionHeading } from "../SectionHeading";
import styles from "./home.module.css";

export function BlogSection() {
  return (
    <section className="section tint" aria-labelledby="blog-title">
      <div className="container">
        <SectionHeading id="blog-title" title="Latest from the blog" text="Short, practical reads on everyday skin and hair care." action={<ButtonLink href="/blog" variant="outline">All articles</ButtonLink>} />
        <ul className={styles.three}>
          {blogs.slice(0, 3).map((p) => <li key={p.slug}><BlogCard post={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}
