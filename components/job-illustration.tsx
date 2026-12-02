import styles from "./job-illustration.module.css";

// Jobs without a photo get one of three calm compositions from the logo's two arches, stable per job.
export const illustrationVariant = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 3;

export function JobIllustration({ id, className }: { id: string; className?: string }) {
  return <div className={`${styles.root}${className ? ` ${className}` : ""}`} data-variant={illustrationVariant(id)} aria-hidden="true"><i /><span /><span /></div>;
}
