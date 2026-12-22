import type { CSSProperties } from "react";
import { images, type ImageAsset, type ImageName } from "@/data/images";

type PhotoProps = {
  name: ImageName;
  /** Use "" only when the photo is decorative or described by nearby text. */
  alt: string;
  /** CSS sizes hint, so browsers download the smallest suitable file. */
  sizes?: string;
  /** Set for photos visible on first load. */
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** Responsive image backed by the pre-built WebP files in /public/images. */
export function Photo({ name, alt, sizes = "(max-width: 700px) 100vw, 50vw", priority, className, style }: PhotoProps) {
  const asset: ImageAsset = images[name];
  const src = (w: number) => `/images/${name}-${w}.webp`;
  const fallback = asset.widths.find((w) => w >= 900) ?? asset.widths[asset.widths.length - 1];
  return (
    // next/image needs a server or custom loader; these files are already optimised.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src(fallback)}
      srcSet={asset.widths.map((w) => `${src(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
