import { sample } from "@/data/clinic";
import { Photo } from "../Photo";
import { TestimonialCarousel } from "../TestimonialCarousel";
import styles from "./home.module.css";

export function TestimonialsSection() {
  return (
    <section className="section" aria-labelledby="testimonials-title">
      <div className={`container ${styles.voices}`}>
        <Photo name="glow" alt="A woman laughing, with moisturiser on her cheek" sizes="(max-width: 860px) 92vw, 36vw" />
        <div>
          <h2 id="testimonials-title">In patients&apos; words</h2>
          {sample.testimonials && <p className="lead">Sample text for now. Genuine reviews, shared with consent, will go here.</p>}
          <TestimonialCarousel />
        </div>
      </div>
    </section>
  );
}
