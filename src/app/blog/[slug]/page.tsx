import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogCard";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHeading } from "@/components/SectionHeading";
import { blogs, getPost } from "@/data/blogs";
import { sample } from "@/data/clinic";
import { pageMetadata } from "@/lib/metadata";
import styles from "./post.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => blogs.map(({ slug }) => ({ slug }));

const anchor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, type: "article" });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const position = blogs.indexOf(post);
  const at = (offset: number) => blogs[(position + offset + blogs.length) % blogs.length];
  const previous = at(-1);
  const next = at(1);

  return (
    <>
      <PageHero overlap title={post.title} text={post.excerpt} crumbs={[{ label: "Blog", href: "/blog" }, { label: post.topic }]}>
        <p className="soft">{post.minutes} min read{sample.articles && ". Sample article, awaiting review by a dermatologist."}</p>
      </PageHero>

      <div className={`container ${styles.cover}`}><Photo name={post.image} alt="" priority sizes="(max-width: 1300px) 100vw, 1216px" /></div>

      <div className={`container ${styles.layout}`}>
        <nav className={styles.contents} aria-label="In this article">
          <h2>In this article</h2>
          <ul>{post.sections.map((s) => <li key={s.heading}><a href={`#${anchor(s.heading)}`}>{s.heading}</a></li>)}</ul>
        </nav>
        <article className={styles.article}>
          {post.sections.map((s) => (
            <section key={s.heading} id={anchor(s.heading)}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
          <p className={styles.disclaimer}>This article gives general information and can&apos;t replace advice from a qualified doctor.</p>
          <nav className={styles.pager} aria-label="More articles">
            <Link href={`/blog/${previous.slug}`}><Icon name="left" /><span><small>Previous</small>{previous.title}</span></Link>
            <Link href={`/blog/${next.slug}`}><span><small>Next</small>{next.title}</span><Icon name="right" /></Link>
          </nav>
        </article>
      </div>

      <section className="section tint">
        <div className="container">
          <SectionHeading title="Keep reading" />
          <ul className={styles.related}>{[2, 3, 4].map((n) => at(n)).map((p) => <li key={p.slug}><BlogCard post={p} /></li>)}</ul>
        </div>
      </section>
    </>
  );
}
