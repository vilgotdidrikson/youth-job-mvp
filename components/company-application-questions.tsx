"use client";
import { useEffect, useRef, useState } from "react";
import { getCompanyQuestions, sendCompanyQuestion, COMPANY_QUESTION_MAX_LENGTH, normalizedCompanyQuestion } from "@/lib/company-questions";
import { createLatestRead, type ReadState } from "@/lib/latest-read";
import { subscribeVisibleRefresh } from "@/lib/visible-refresh";
import { assessmentEvidenceCopy } from "@/lib/assessment-evidence-copy";
import type { ApplicationCompletion, ApplicationFollowup } from "@/lib/application-completions";
import styles from "./company-application-questions.module.css";

type QuestionsProps = { jobId: string; youthId: string; canAsk: boolean; application?: ApplicationCompletion | null };

export function CompanyApplicationQuestions(props: QuestionsProps) {
  return <Questions key={`${props.jobId}:${props.youthId}`} {...props} />;
}
function Questions({ jobId, youthId, canAsk, application }: QuestionsProps) {
  const [state, setState] = useState<ReadState<ApplicationFollowup[]>>({ status: "loading" });
  const [open, setOpen] = useState(false), [text, setText] = useState("");
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [message, setMessage] = useState("");
  const reader = useRef<ReturnType<typeof createLatestRead<ApplicationFollowup[]>> | null>(null);
  const request = useRef<{ text: string; key: string } | null>(null);
  const lock = useRef(false), alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    const current = createLatestRead<ApplicationFollowup[]>({ read: (_, signal) => getCompanyQuestions(jobId, youthId, signal, true), update: setState, errorMessage: "Kompletteringsfrågorna kunde inte hämtas." });
    reader.current = current; void current.load();
    const unsubscribe = subscribeVisibleRefresh(() => current.load());
    return () => { alive.current = false; current.stop(); reader.current = null; unsubscribe(); };
  }, [jobId, youthId]);
  const items = state.status === "ready" ? state.value : [];
  const companyItems = items.filter(item => item.question_source === "company");
  const pending = companyItems.filter(item => item.status === "pending").length;
  const maySend = canAsk && state.status === "ready" && pending < 2 && companyItems.length < 5;
  const originalQuestions = application?.questions ?? [];
  const send = async () => {
    if (lock.current || !maySend || !alive.current) return;
    const question = normalizedCompanyQuestion(text);
    if (!question || question.length > COMPANY_QUESTION_MAX_LENGTH) { setError("Skriv en fråga på högst 500 tecken."); return; }
    lock.current = true; setBusy(true); setError(""); setMessage("");
    // Preserve the key after an uncertain result: retrying the same text cannot send twice.
    if (!request.current || request.current.text !== question) request.current = { text: question, key: crypto.randomUUID() };
    try {
      await sendCompanyQuestion(jobId, youthId, question, request.current.key);
      if (!alive.current) return;
      request.current = null; setText(""); setOpen(false); setMessage("Frågan är skickad. Kandidaten får en notis och kan svara under Ansökningar.");
      await reader.current?.load();
    } catch (reason) { if (alive.current) setError(reason instanceof Error ? reason.message : "Frågan kunde inte skickas."); }
    finally { lock.current = false; if (alive.current) setBusy(false); }
  };
  return <section className={styles.panel} aria-label="Frågor och svar">
    <header><h3>Frågor och svar</h3>{canAsk && !open && <button type="button" className="secondary-btn" disabled={!maySend || busy} onClick={() => { setOpen(true); setMessage(""); }}>Ställ en kompletteringsfråga</button>}</header>
    {originalQuestions.length > 0 && <section>
      <h4>Ansökningsfrågor</h4>
      <dl>{originalQuestions.map(question => {
        const answer = application?.answers[question.id]?.trim();
        return <div key={question.id}><dt>{question.question}</dt><dd data-unanswered={!answer || undefined}>{answer ? assessmentEvidenceCopy(answer) : (application?.omitted_question_ids ?? []).includes(question.id) ? "Kandidaten avstod" : "Inget svar ännu"}</dd></div>;
      })}</dl>
    </section>}
    {state.status === "loading" ? <p role="status">Hämtar kompletteringar…</p> : state.status === "error" ? <div><p role="alert">{state.message}</p><button type="button" className="secondary-btn" onClick={() => void reader.current?.load()}>Försök igen</button></div> : items.length > 0 ? <section>
      <h4>Kompletteringar</h4>
      <dl>{items.map(item => <div key={item.id}>
        <dt>{item.question}{item.question_source === "company" && <span>Från er</span>}</dt>
        <dd data-unanswered={item.status !== "answered" || undefined}>{item.status === "answered" ? assessmentEvidenceCopy(item.answer) : item.status === "skipped" ? "Kandidaten avstod" : "Inväntar svar"}</dd>
      </div>)}</dl>
    </section> : !originalQuestions.length && <p>Det finns inga frågor för den här ansökan ännu.</p>}
    {canAsk && state.status === "ready" && !maySend && <p>{companyItems.length >= 5 ? "Fem egna frågor har skickats för den här ansökan." : "Invänta svar på de två obesvarade frågorna."}</p>}
    {open && <form onSubmit={event => { event.preventDefault(); void send(); }}>
      <label htmlFor={`company-question-${jobId}-${youthId}`}>Din fråga</label><textarea id={`company-question-${jobId}-${youthId}`} value={text} maxLength={COMPANY_QUESTION_MAX_LENGTH} rows={3} disabled={busy || !canAsk} onChange={event => { setText(event.target.value); setError(""); }} />
      <p>Fråga om jobbet eller ansökan. Svaret är frivilligt. Högst 500 tecken.</p>
      <div><button type="submit" className="cta-btn" disabled={busy || !maySend}>{busy ? "Skickar…" : "Skicka fråga"}</button><button type="button" className="secondary-btn" disabled={busy} onClick={() => { setOpen(false); setError(""); }}>Avbryt</button></div>
    </form>}
    {error && <p role="alert" className={styles.error}>{error}</p>}{message && <p role="status">{message}</p>}
  </section>;
}
