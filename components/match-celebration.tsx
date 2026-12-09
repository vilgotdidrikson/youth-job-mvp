"use client";
import Link from "next/link";
import { ModalDialog } from "./modal-dialog";
import { UiIcon } from "./ui-icon";
import styles from "./match-celebration.module.css";

/** U7: the one celebrated moment, shown once per new match. */
export function MatchCelebration({ companyName, jobTitle, onMessage, onClose }: { companyName: string; jobTitle?: string; onMessage: () => void; onClose: () => void }) {
  return <ModalDialog labelledBy="match-celebration-title" onClose={onClose} className={styles.dialog}>
    <section className={styles.panel}>
      <div className={styles.arches} aria-hidden="true"><span>Du</span><span>{companyName.trim().charAt(0).toUpperCase() || "?"}</span></div>
      <h2 id="match-celebration-title">Det är en match!</h2>
      <p className={styles.lead}>{companyName} vill också prata med dig{jobTitle ? <> om <strong>{jobTitle}</strong></> : null}.</p>
      <div className={styles.actions}>
        <button type="button" className={styles.primary} autoFocus onClick={onMessage}><UiIcon name="chat" width="20" height="20" />Skriv ett meddelande</button>
        <Link href="/swipe" className={styles.secondary} onClick={onClose}>Fortsätt upptäcka</Link>
      </div>
      <p className={styles.note}>Dela aldrig personnummer eller bankuppgifter i chatten.</p>
    </section>
  </ModalDialog>;
}

const SEEN_KEY = (userId: string) => `mnw-match-celebrated:${userId}`;
const RECENT_MS = 14 * 24 * 60 * 60 * 1000;
export function celebratedMatches(userId: string): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(SEEN_KEY(userId)) || "[]") as string[]); } catch { return new Set(); }
}
export function markMatchCelebrated(userId: string, conversationId: string) {
  try { const seen = celebratedMatches(userId); seen.add(conversationId); localStorage.setItem(SEEN_KEY(userId), JSON.stringify([...seen].slice(-200))); } catch { /* Storage may be disabled. */ }
}
/** Only matches from the last two weeks are celebrated, so existing matches do not all pop up at once. */
export function isRecentMatch(createdAt: unknown, now = Date.now()) {
  const time = new Date(String(createdAt ?? "")).getTime();
  return Number.isFinite(time) && now - time < RECENT_MS;
}
