import type { GalleryItem } from "@/data/gallery";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import styles from "./GalleryGrid.module.css";

export function GalleryCard({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  return (
    <button type="button" className={styles.card} onClick={onOpen} aria-haspopup="dialog">
      <Photo name={item.image} alt={item.caption} sizes="(max-width: 700px) 50vw, 400px" style={item.position ? { objectPosition: item.position } : undefined} />
      <span className={styles.expand}><Icon name="expand" size={18} /></span>
    </button>
  );
}
