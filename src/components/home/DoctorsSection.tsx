import { doctors } from "@/data/doctors";
import { DoctorCard } from "../DoctorCard";
import styles from "./home.module.css";

export function DoctorsSection() {
  return (
    <section className="section" aria-label={doctors.length > 1 ? "Our doctors" : "Our doctor"}>
      <div className={`container ${styles.doctors}`}>
        {doctors.map((d) => <DoctorCard key={d.id} doctor={d} />)}
      </div>
    </section>
  );
}
