"use client";

import Link from "next/link";
import { useState } from "react";
import { BlogCard } from "@/components/BlogCard";
import { ButtonLink } from "@/components/ButtonLink";
import { Photo } from "@/components/Photo";
import { blogs } from "@/data/blogs";
import styles from "./blog.module.css";

const topics = ["All", ...new Set(blogs.map((b) => b.topic))];

export function BlogList() {
  const [topic, setTopic] = useState("All");
  const all = topic === "All";
  const [lead, ...rest] = blogs;
  const shown = all ? rest : blogs.filter((b) => b.topic === topic);

  return (
    <>
      <div className={styles.topics} role="group" aria-label="Filter articles by topic">
        {topics.map((t) => <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)}>{t}</button>)}
      </div>
      <p className="sr-only" role="status">{all ? blogs.length : shown.length} articles shown</p>

      {all && (
        <article className={styles.lead}>
          <Photo name={lead.image} alt="" priority sizes="(max-width: 850px) 100vw, 55vw" />
          <div>
            <p className={styles.meta}>{lead.topic}, {lead.minutes} min read</p>
            <h2><Link href={`/blog/${lead.slug}`}>{lead.title}</Link></h2>
            <p className="lead">{lead.excerpt}</p>
          </div>
        </article>
      )}

      <ul className={styles.grid}>
        {shown.map((post) => <li key={post.slug}><BlogCard post={post} /></li>)}
        <li className={`dark ${styles.ask}`}>
          <h2>Have a question about your own skin?</h2>
          <p>An article can only go so far. An examination gives you an answer that fits you.</p>
          <ButtonLink href="/appointment" variant="accent">Request a visit</ButtonLink>
        </li>
      </ul>
    </>
  );
}
