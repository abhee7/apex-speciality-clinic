import { clinic, emailHref, phoneHref, whatsappHref } from "@/data/clinic";
import { Icon } from "./Icon";
import styles from "./ContactCard.module.css";

export function ContactCard() {
  return (
    <address className={`dark ${styles.card}`}>
      <ul>
        <li>
          <span><Icon name="phone" /></span>
          <div><strong>Call</strong><a href={phoneHref}>{clinic.phone.display}</a></div>
        </li>
        <li>
          <span><Icon name="chat" /></span>
          <div><strong>WhatsApp</strong><a href={whatsappHref} target="_blank" rel="noopener noreferrer">Start a chat<i className="sr-only"> (opens in a new tab)</i></a></div>
        </li>
        {clinic.email && (
          <li>
            <span><Icon name="mail" /></span>
            <div><strong>Email</strong><a href={emailHref}>{clinic.email}</a></div>
          </li>
        )}
        <li>
          <span><Icon name="pin" /></span>
          <div><strong>Visit</strong>{clinic.address.map((line) => <p key={line}>{line}</p>)}</div>
        </li>
        <li>
          <span><Icon name="clock" /></span>
          <div>
            <strong>Opening hours</strong>
            <dl>{clinic.hours.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>
          </div>
        </li>
      </ul>
    </address>
  );
}
