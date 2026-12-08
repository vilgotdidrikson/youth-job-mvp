"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { CvFormDraft } from "@/lib/account-cv-draft";
import { ownedCvHeaders } from "@/lib/cv-save-workflow";
import {
  addCvInterviewFacts, cvInterviewAnswerLimit, cvInterviewFields, cvInterviewFollowupLimit, defaultCvInterviewPrompt,
  remainingCvInterviewTopics, type CvInterviewFacts, type CvInterviewReply, type CvTextInterview,
} from "@/lib/cv-text-interview";
import { UiIcon } from "./ui-icon";
import styles from "./profile-chat.module.css";

function cvLinks(answer: string): CvInterviewFacts {
  const links: CvInterviewFacts = {};
  for (const match of answer.matchAll(/https:\/\/[^\s<>()[\]]+/gu)) {
    const value = match[0].replace(/[,.!?;]+$/u, "");
    try {
      const url = new URL(value);
      if (url.username || url.password) continue;
      const isLinkedIn = url.hostname === "linkedin.com" || url.hostname.endsWith(".linkedin.com");
      if (isLinkedIn) links.linkedin ??= value;
      else if (/\bportfolio\b/iu.test(answer)) links.portfolio ??= value;
      else links.otherLink ??= value;
    } catch { /* Leave invalid links out of the CV. */ }
  }
  return links;
}

export function CvInterview({ owner, draft, history, input, onInput, onUpdate, onGenerate, busy }: {
  owner: string;
  draft: CvFormDraft;
  history: CvTextInterview | null;
  input: string;
  onInput: (value: string) => void;
  onUpdate: (draft: CvFormDraft, history: CvTextInterview) => void;
  onGenerate: () => void;
  busy: boolean;
}) {
  const log = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const generateRef = useRef<HTMLButtonElement>(null);
  const request = useRef<AbortController | null>(null);
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState("");
  const turns = history?.turns ?? [];
  const prompt = history ? history.next : defaultCvInterviewPrompt(remainingCvInterviewTopics(draft, [])[0]);
  const hasFacts = cvInterviewFields.some(field => draft[field].trim());
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [history, waiting]);

  async function send(skip: boolean) {
    if (!prompt || request.current || busy || (!skip && !input.trim())) return;
    const answer = skip ? "" : input.trim();
    const remaining = remainingCvInterviewTopics(draft, [...turns.map(turn => turn.topic), prompt.topic]);
    const links = cvLinks(answer);
    const accept = ({ facts, next }: CvInterviewReply) => {
      onUpdate(addCvInterviewFacts(draft, { ...facts, ...links }), { turns: [...turns, { ...prompt, answer }], next });
      onInput("");
      if (!next) requestAnimationFrame(() => generateRef.current?.focus());
      else if (skip) inputRef.current?.focus();
    };
    setError("");
    if (skip) {
      accept({ facts: {}, next: defaultCvInterviewPrompt(remaining[0]) });
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    setWaiting(true);
    try {
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(17_000)]);
      const headers = await ownedCvHeaders(owner, signal);
      const response = await fetch("/api/youth/cv/interview", {
        method: "POST", headers: { ...headers, "Content-Type": "application/json" }, signal,
        body: JSON.stringify({
          topic: prompt.topic, question: prompt.question, answer, remaining,
          followup: !prompt.followup && turns.filter(turn => turn.followup).length < cvInterviewFollowupLimit,
        }),
      });
      const reply = await response.json() as CvInterviewReply & { error?: string };
      if (!response.ok) throw new Error(reply.error ?? "CV-chatten kunde inte svara just nu. Försök igen.");
      signal.throwIfAborted();
      accept(reply);
    } catch (reason) {
      if (!controller.signal.aborted) setError(reason instanceof Error && reason.name !== "TimeoutError" ? reason.message : "Svaret dröjde. Försök skicka igen.");
    } finally {
      request.current = null;
      if (!controller.signal.aborted) setWaiting(false);
    }
  }

  return <section className={styles.interview} aria-label="CV-chatt">
    <div className={styles.chatTop}><span aria-hidden="true"><UiIcon name="sparkle" width="20" /></span><strong>MatchnWorks CV-assistent</strong></div>
    <div ref={log} className={styles.transcript} role="log" aria-label="Meddelanden">
      {turns.map((turn, index) => <div key={index} className={styles.turn}>
        <p className={styles.ai}>{turn.question}</p>
        {turn.answer && <p className={styles.youth}><span className="sr-only">Du: </span>{turn.answer}</p>}
      </div>)}
      {prompt ? <p className={styles.ai}>{prompt.question}</p>
        : <p className={styles.ai}>{hasFacts ? "Nu kan jag skriva ett CV-utkast av det du har berättat. Du får granska utkastet innan du sparar det." : "Dina svar räcker inte för ett CV ännu. Du kan fylla i ett formulär eller välja att skriva själv."}</p>}
      {waiting && <><p className={styles.youth}><span className="sr-only">Du: </span>{input.trim()}</p><p className={styles.ai} role="status">Skriver…</p></>}
    </div>
    <div className={styles.chatFooter}>
      {prompt && <form onSubmit={event => { event.preventDefault(); void send(false); }}>
        <div className={styles.sendRow}>
          <textarea ref={inputRef} value={waiting ? "" : input} rows={2} maxLength={cvInterviewAnswerLimit} readOnly={waiting || busy}
            onChange={event => onInput(event.target.value)} onKeyDown={event => {
              if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                event.preventDefault();
                void send(false);
              }
            }}
            aria-label="Ditt meddelande" placeholder="Skriv ditt svar…" />
          <button type="submit" className="cta-btn" aria-label="Skicka svar" disabled={!input.trim() || waiting || busy}><UiIcon name="arrow" width="22" /></button>
        </div>
        {error && <p role="alert">{error}</p>}
      </form>}
      <div className={styles.chatTools}>
        {!waiting && !busy && (turns.length > 0 || error) && <Link className={styles.textButton} href="/youth/cv?return=build&method=form">{prompt ? "Fortsätt i formuläret" : "Ändra uppgifterna i formuläret"}</Link>}
        {prompt && <button type="button" className={styles.textButton} disabled={waiting || busy} onClick={() => void send(true)}>Hoppa över</button>}
        <button ref={generateRef} type="button" className={`${styles.textButton} ${styles.generate}`} disabled={waiting || busy || !hasFacts || Boolean(input.trim())} onClick={onGenerate}>{busy ? "AI:n skriver…" : "Skapa CV-utkast"}</button>
      </div>
    </div>
  </section>;
}
