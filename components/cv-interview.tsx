"use client";

import { useEffect, useRef, useState } from "react";
import type { CvFormDraft } from "@/lib/account-cv-draft";
import { ownedCvHeaders } from "@/lib/cv-save-workflow";
import { profileChatFields, profileChatTextLimit, type ProfileChatField } from "@/lib/profile-chat";
import { UiIcon } from "./ui-icon";
import styles from "./profile-chat.module.css";

const QUESTIONS = [
  ["about", "Hej! Vi börjar med några ord om dig. Vad vill du att en arbetsgivare ska veta?", null],
  ["experience", profileChatFields.experience[0], "experience"],
  ["school", profileChatFields.education[0], "education"],
  ["skills", profileChatFields.tools[0], "tools"],
  ["languages", profileChatFields.languages[0], "languages"],
  ["merits", profileChatFields.licences[0], "licences"],
] as const satisfies readonly [keyof CvFormDraft, string, ProfileChatField | null][];

export function CvInterview({ owner, draft, index, onMove, onAnswer, onGenerate, busy }: {
  owner: string;
  draft: CvFormDraft;
  index: number;
  onMove: (index: number) => void;
  onAnswer: (field: typeof QUESTIONS[number][0], answer: string) => void;
  onGenerate: () => void;
  busy: boolean;
}) {
  const bottom = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const [following, setFollowing] = useState(false);
  const [followups, setFollowups] = useState<Partial<Record<number, string>>>({});
  const question = QUESTIONS[index];
  const followupField = question?.[2];
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    const log = bottom.current?.parentElement;
    if (log) log.scrollTop = log.scrollHeight;
  }, [index, followups]);

  async function askForHelp(field: ProfileChatField) {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setFollowing(true);
    let responseQuestion: string = profileChatFields[field][2];
    try {
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(17_000)]);
      const headers = await ownedCvHeaders(owner, signal);
      const response = await fetch("/api/youth/profile/coach", {
        method: "POST", headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ field }), signal,
      });
      const result = response.ok ? await response.json() : null;
      if (typeof result?.question === "string") responseQuestion = result.question;
    } catch {
      // Keep the interview usable when the optional help request times out.
    } finally {
      if (!controller.signal.aborted) {
        setFollowups(current => ({ ...current, [index]: responseQuestion }));
        setFollowing(false);
      }
      request.current = null;
    }
  }

  return <section className={styles.interview} aria-label="CV-chatt">
    <div className={styles.chatTop}><span aria-hidden="true"><UiIcon name="sparkle" width="20" /></span><strong>MatchnWorks CV-assistent</strong></div>
    <div className={styles.transcript} role="log" aria-label="Meddelanden">
      {QUESTIONS.slice(0, index + 1).map(([field, prompt], position) => <div key={field} className={styles.turn}>
        <p className={styles.ai}>{prompt}</p>
        {followups[position] && <p className={styles.ai}>{followups[position]}</p>}
        {position < index && draft[field].trim() && <p className={styles.youth}><span className="sr-only">Du: </span>{draft[field]}</p>}
      </div>)}
      {!question && <p className={styles.ai}>Nu kan jag skriva ett CV-utkast av dina svar. Du får granska utkastet innan du sparar det.</p>}
      <div ref={bottom} />
    </div>
    {question ? <form className={styles.chatFooter} onSubmit={event => {
      event.preventDefault();
      if (draft[question[0]].trim() && !following) onMove(index + 1);
    }}>
      <div className={styles.sendRow}>
        <textarea value={draft[question[0]]} rows={2} maxLength={profileChatTextLimit}
          onChange={event => onAnswer(question[0], event.target.value)}
          onKeyDown={event => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              if (draft[question[0]].trim() && !following) onMove(index + 1);
            }
          }}
          aria-label="Ditt meddelande" placeholder="Skriv ditt svar…" />
        <button type="submit" className="cta-btn" aria-label="Skicka svar" disabled={!draft[question[0]].trim() || following}><UiIcon name="arrow" width="22" /></button>
      </div>
      <div className={styles.chatTools}>
        {index > 0 && <button type="button" className={styles.textButton} disabled={following} onClick={() => onMove(index - 1)}>Föregående</button>}
        {followupField && !followups[index] && <button type="button" className={styles.textButton} disabled={following} onClick={() => void askForHelp(followupField)}>{following ? "Hämtar en följdfråga…" : "Ge mig en följdfråga"}</button>}
        <button type="button" className={styles.textButton} disabled={following} onClick={() => { onAnswer(question[0], ""); onMove(index + 1); }}>Hoppa över</button>
      </div>
    </form> : <div className={`${styles.chatFooter} ${styles.actions}`}>
      <button type="button" className="secondary-btn" disabled={busy} onClick={() => onMove(0)}>Ändra svar</button>
      <button type="button" className="cta-btn" disabled={busy || !QUESTIONS.some(([field]) => draft[field].trim())} onClick={onGenerate}>{busy ? "AI:n skriver…" : "Skapa CV-utkast"}</button>
    </div>}
  </section>;
}

export const finalCvInterviewStep = QUESTIONS.length;
