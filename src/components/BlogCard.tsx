import Link from "next/link";
import type { BlogPost } from "@/data/blogs";
import { Photo } from "./Photo";
import styles from "./BlogCard.module.css";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className={styles.card} data-reveal>
      <div className={styles.media}>
        <Photo name={post.image} alt="" sizes="(max-width: 700px) 100vw, 400px" />
      </div>
      <p className={styles.meta}>{post.topic}, {post.minutes} min read</p>
      <h3><Link href={`/blog/${post.slug}`} className={styles.link}>{post.title}</Link></h3>
      <p className={`soft ${styles.excerpt}`}>{post.excerpt}</p>
    </article>
  );
}
