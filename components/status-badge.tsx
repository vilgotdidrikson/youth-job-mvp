import { UiIcon } from "./ui-icon";
import styles from "./status-badge.module.css";

/** One pill per recruitment status, identical on candidates, applications and chats (HANDOFF §3). */
export type BadgeStatus = "new" | "matched" | "contact" | "interview" | "hired" | "closed";

const LABELS: Record<BadgeStatus, string> = {
  new: "Ny", matched: "Matchad", contact: "Kontakt pågår", interview: "Intervju", hired: "Anställd", closed: "Avslutad",
};

export function StatusBadge({ status, label, className }: { status: BadgeStatus; label?: string; className?: string }) {
  return <span className={`${styles.badge} ${styles[status]}${className ? ` ${className}` : ""}`}>
    {status === "hired" && <UiIcon name="check" width="14" height="14" />}
    {label ?? LABELS[status]}
  </span>;
}
