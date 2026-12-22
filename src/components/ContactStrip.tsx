import { clinic, phoneHref } from "@/data/clinic";
import { ButtonLink } from "./ButtonLink";
import styles from "./ContactStrip.module.css";
import { Icon } from "./Icon";

export function ContactStrip() {
  return (
    <section className="dark" aria-label="Contact at a glance">
      <div className={`container ${styles.strip}`}>
        <a href={phoneHref} className={styles.item}>
          <span className={styles.icon}><Icon name="phone" /></span>
          <span><small>Call the clinic</small>{clinic.phone.display}</span>
        </a>
        <div className={styles.item}>
          <span className={styles.icon}><Icon name="clock" /></span>
          <span><small>{clinic.hours[0].days}</small>{clinic.hours[0].time}</span>
        </div>
        <ButtonLink href="/appointment" variant="accent">Request an appointment</ButtonLink>
      </div>
    </section>
  );
}
