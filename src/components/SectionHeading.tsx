import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  title: string;
  text?: string;
  /** Optional link or button, aligned to the end on wide screens. */
  action?: ReactNode;
  align?: "start" | "center";
  id?: string;
};

export function SectionHeading({ title, text, action, align = "start", id }: SectionHeadingProps) {
  return (
    <div className={`${styles.heading} ${align === "center" ? styles.center : ""}`} data-reveal>
      <div>
        <h2 id={id}>{title}</h2>
        {text && <p className="lead">{text}</p>}
      </div>
      {action}
    </div>
  );
}
