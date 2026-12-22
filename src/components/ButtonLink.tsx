import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "accent" | "outline";
  /** Hide the arrow disc on secondary actions. */
  arrow?: boolean;
  className?: string;
};

/** Link styled as a pill button. External, tel and mailto links use a plain anchor. */
export function ButtonLink({ href, children, variant = "primary", arrow = true, className = "" }: ButtonLinkProps) {
  const cls = ["btn", variant !== "primary" && `btn-${variant}`, className].filter(Boolean).join(" ");
  const content = (
    <>
      <span>{children}</span>
      {arrow && <span className="disc"><Icon name="arrow" size={18} /></span>}
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={cls}>{content}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={cls} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
    </a>
  );
}
