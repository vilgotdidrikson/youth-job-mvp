import Image from "next/image";
import { JobIllustration } from "./job-illustration";
import { UiIcon } from "./ui-icon";
import styles from "./job-card-preview.module.css";

/** F2: the job card exactly as young people meet it in Upptäck, drawn from the form while the company writes. */
export function JobCardPreview({ title, description, companyName, city, employmentType, salary, image }: { title: string; description: string; companyName: string; city: string; employmentType: string; salary: string; image?: string }) {
  const missing = [!salary && "Lön saknas", !city && "Ort saknas"].filter(Boolean) as string[];
  return <div className={styles.card} aria-hidden="true">
    <div className={styles.media}>{image ? <Image src={image} alt="" fill sizes="380px" className={styles.image} unoptimized /> : <JobIllustration id={title || "preview"} />}<div className={styles.shade} /><p className={styles.company}><span>{companyName.trim().charAt(0).toUpperCase() || "?"}</span>{companyName}</p></div>
    <div className={styles.body}>
      <h3>{title.trim() || "Jobbtitel"}</h3>
      <p>{description.trim() || "Beskrivningen visas här."}</p>
      <div className={styles.chips}>{[city && <span key="city"><UiIcon name="pin" width="14" height="14" />{city}</span>, employmentType && <span key="type">{employmentType}</span>, salary && <span key="salary">{salary}</span>, ...missing.map(text => <span key={text} className={styles.warning}>{text}</span>)].filter(Boolean)}</div>
    </div>
  </div>;
}
