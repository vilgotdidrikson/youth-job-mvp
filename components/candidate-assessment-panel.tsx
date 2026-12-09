"use client";

import { useEffect, useRef, useState } from "react";
import { authenticatedHeaders } from "@/lib/api-client";
import type { CandidateAssessment } from "@/lib/candidate-assessment";
import { getApplicationFollowups, type ApplicationFollowup } from "@/lib/application-completions";
import type { ApplicationCompletion } from "@/lib/application-completions";
import { getSupabaseClient } from "@/lib/supabase";
import { subscribeVisibleRefresh } from "@/lib/visible-refresh";
import { assessmentDeadline, observeAssessment } from "@/lib/assessment-progress";

import { CandidateAssessmentHistory } from "./candidate-assessment-history";
import { StatusBadge } from "./status-badge";
import { TabList } from "./tab-list";
import { tabPanelProps } from "@/lib/tab-keyboard";
import { UiIcon } from "./ui-icon";
import styles from "./candidate-assessment-panel.module.css";

const CONFIDENCE = { low: "Begränsat underlag", medium: "Delvis underlag", high: "Gott underlag" };
const STATUS = { fulfilled: "Stöd i underlaget", unfulfilled: "Uttrycklig motsägelse", unknown: "Okänd uppgift – tillräckligt belägg saknas" };
const CONFIDENCE_BADGE = { low: "closed", medium: "interview", high: "matched" } as const;

export function CandidateAssessmentPanel({ jobId, youthUserId, application }: { jobId: string; youthUserId: string; application?: ApplicationCompletion | null }) {
  return <AssessmentPanel key={`${jobId}:${youthUserId}`} jobId={jobId} youthUserId={youthUserId} application={application} />;
}

function AssessmentPanel({ jobId, youthUserId, application }: { jobId: string; youthUserId: string; application?: ApplicationCompletion | null }) {
  const [assessment, setAssessment] = useState<CandidateAssessment | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [pdfStatus, setPdfStatus] = useState("");
  const [temporary, setTemporary] = useState(false);
  const [followups, setFollowups] = useState<ApplicationFollowup[]>([]);
  const [followupMessage, setFollowupMessage] = useState("");
  const [automaticStatus, setAutomaticStatus] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [view, setView] = useState<"summary" | "criteria">("summary");
  const observer = useRef<ReturnType<typeof observeAssessment> | null>(null);
  useEffect(() => {
    const params = { p_job_id: jobId, p_youth_user_id: youthUserId };
    const watch = observeAssessment({
      visible: () => document.visibilityState === "visible",
      read: async (signal) => {
        const { data, error } = await getSupabaseClient().rpc("get_application_assessment_state", params).abortSignal(signal);
        if (error || !data) throw new Error("Assessment read failed");
        return data;
      },
      enqueue: async (signal) => {
        const { error } = await getSupabaseClient().rpc("request_application_assessment", params).abortSignal(signal);
        if (error) throw new Error("Assessment request failed");
      },
      update: (data) => {
        setAutomaticStatus(data.status === "failed" && data.retrying ? "pending" : data.status);
        setError("");
        if (data.status === "unavailable") {
          setAssessment(null); setTemporary(false); setPdfStatus(""); setUpdatedAt(null);
        } else if (data.assessment) {
          setAssessment(data.assessment); setTemporary(false);
          setPdfStatus((data.assessment as CandidateAssessment & { pdfStatus?: string }).pdfStatus ?? "none");
          setUpdatedAt(data.updated_at ?? null);
        }
      },
      fail: setError,
    });
    observer.current = watch;
    const stopRefresh = subscribeVisibleRefresh(watch.refresh);
    return () => { watch.stop(); stopRefresh(); };
  }, [jobId, youthUserId]);
  const request = useRef<AbortController | null>(null);
  const followupRevision = useRef(0);
  useEffect(() => {
    let active = true;
    const revisions = followupRevision;
    const initialRevision = followupRevision.current;
    void getApplicationFollowups(jobId).then((items) => {
      if (active && initialRevision === followupRevision.current) setFollowups(items.filter((item) => item.youth_user_id === youthUserId));
    }).catch(() => {});
    const unsubscribe = subscribeVisibleRefresh(async () => {
      if (request.current && !request.current.signal.aborted) return;
      const revision = followupRevision.current;
      const items = await getApplicationFollowups(jobId);
      if (active && revision === followupRevision.current) setFollowups(items.filter((item) => item.youth_user_id === youthUserId));
    });
    return () => { active = false; revisions.current++; unsubscribe(); request.current?.abort(); };
  }, [jobId, youthUserId]);
  const analyze = async () => {
    if (request.current) return;
    observer.current?.stop();
    followupRevision.current++;
    const controller = new AbortController(); request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 55_000);
    setBusy(true); setError(""); setAutomaticStatus("");
    try {
      const headers = await assessmentDeadline(authenticatedHeaders(), controller.signal);
      const response = await assessmentDeadline(fetch("/api/company/candidate-assessment", { method: "POST", signal: controller.signal,
        headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify({ jobId, youthUserId }) }), controller.signal);
      const data = await assessmentDeadline(response.json(), controller.signal);
      if (data.code === "assessment_unavailable" && !response.ok) {
        setAssessment(null); setTemporary(false); setPdfStatus(""); setUpdatedAt(null);
        setAutomaticStatus("unavailable");
        return;
      }
      if (!response.ok) throw new Error(data.error || "Kunde inte bedöma underlaget.");
      if (!data.assessment || !Array.isArray(data.assessment.criteria)) throw new Error("Svaret saknade en bedömning. Försök igen.");
      setAssessment(data.assessment);
      setPdfStatus(data.pdfStatus ?? "none");
      setTemporary(data.temporary === true);
      setUpdatedAt(data.temporary ? null : data.createdAt ?? new Date().toISOString());
      setAutomaticStatus("completed");
      setFollowupMessage(data.followups?.queued > 0 ? `${data.followups.queued} individuella frågor har skickats till kandidaten. Svaren kompletterar den befintliga ansökan.` : "");
      // Supplementation must not turn a successful assessment into a failed update.
      const revision = ++followupRevision.current;
      void getApplicationFollowups(jobId).then((questions) => {
        if (!controller.signal.aborted && revision === followupRevision.current) setFollowups(questions.filter((item) => item.youth_user_id === youthUserId));
      }).catch(() => {});
    } catch (reason) {
      if (request.current === controller) setError(reason instanceof Error ? reason.message : "Kunde inte bedöma underlaget.");
    } finally {
      clearTimeout(timeout);
      if (request.current === controller) { setBusy(false); request.current = null; }
    }
  };
  const unavailable = automaticStatus === "unavailable";
  // The count covers the criteria that make up the match grade (traits, trainable and excluded have weight 0).
  const counted = assessment?.criteria.filter(criterion => criterion.weight > 0) ?? [];
  const supported = counted.filter(criterion => criterion.status === "fulfilled").length;
  const unknown = counted.filter(criterion => criterion.status === "unknown").length;
  const missing = counted.length - supported - unknown;
  const tabsId = `assessment-${jobId}-${youthUserId}`;
  const note = "Bedömningen visar vilket underlag som finns. Saknade uppgifter räknas inte som avslag. Ni fattar alltid beslutet själva.";
  return <section className={`candidate-assessment-panel ${styles.panel}`} aria-label="Matchningsunderlag" aria-busy={busy}>
    <header className={styles.head}><h3><UiIcon name="sparkle" width="20" height="20" />Matchningsunderlag</h3>{!unavailable && <button type="button" className={styles.update} disabled={busy} onClick={() => void analyze()}>{busy ? "Beräknar…" : error || temporary ? "Försök igen" : assessment ? "Uppdatera bedömning" : "Visa matchningsbedömning"}</button>}</header>
    {assessment && <div className={styles.summary}><p className={styles.percent}>{assessment.score === null ? <span className={styles.noScore}>Matchgrad saknas</span> : <><strong>{assessment.score}</strong> %</>}</p><div><StatusBadge status={CONFIDENCE_BADGE[assessment.confidence]} label={CONFIDENCE[assessment.confidence]} /><p>{note}</p></div>{assessment.score !== null && <span className={styles.meter} aria-hidden="true"><span style={{ width: `${Math.max(0, Math.min(100, assessment.score))}%` }} /></span>}</div>}
    <p role="status" aria-live="polite" className={styles.state}>{busy ? "Beräknar" : unavailable ? "Ingen AI-bedömning är tillgänglig. Du kan läsa ansökan och CV:t som vanligt." : error ? "Kunde inte uppdateras" : ["pending", "processing"].includes(automaticStatus) ? "Beräknar automatiskt – du kan också uppdatera bedömningen direkt." : assessment ? temporary ? "Preliminärt underlag" : "" : "Hämtar bedömning…"}</p>
    {error && <p role="alert" className={styles.alert}>{error}{assessment ? " Tidigare underlag visas nedan." : " Du kan fortfarande öppna kandidatens CV för egen granskning."}</p>}
    {updatedAt && <p className={styles.meta}>Senaste färdiga bedömning: <time dateTime={updatedAt}>{new Date(updatedAt).toLocaleString("sv-SE")}</time></p>}
    {pdfStatus === "unreadable" && <p role="status" className={styles.notice}>PDF-CV:t kunde inte läsas automatiskt. Öppna CV:t för egen granskning. Bedömningen använder övriga uppgifter.</p>}
    {temporary && pdfStatus !== "unreadable" && <p role="status" className={styles.notice}>En preliminär bedömning visas. Automatisk analys är tillfälligt otillgänglig; försök igen senare.</p>}
    {assessment?.inputStatus === "review_required" && <p role="status" className={styles.notice}>Delar av underlaget har utelämnats vid lokal rensning. Bedömningen är begränsad. Kandidaten kan behöva rätta eller komplettera; utelämnade uppgifter är inte ett underkännande.</p>}
    {assessment && <>
      <TabList id={tabsId} label="Visa underlag" className={styles.tabs} items={[{ value: "summary", label: "Sammanfattning" }, { value: "criteria", label: <>Krav <span>{counted.length}</span></> }]} value={view} onChange={setView} />
      <div className={styles.tabPanel} {...tabPanelProps(tabsId, view)}>{view === "summary" ? <div className={styles.summaryText}>
        {counted.length > 0 && <ul className={styles.requirementSummary} aria-label="Bedömda krav">
          {supported > 0 && <li data-status="fulfilled">{supported} uppfyllda</li>}
          {missing > 0 && <li data-status="unfulfilled">{missing} ej uppfyllda</li>}
          {unknown > 0 && <li data-status="unknown">{unknown} saknar underlag</li>}
        </ul>}<p>{assessment.score === null ? "Matchgrad saknas" : `${assessment.score} % av bedömda faktakriterier`} · {assessment.coverage} % täckning · {CONFIDENCE[assessment.confidence]}</p><p>{assessment.explanation}</p><p>Egenskaper och sådant som kan läras på plats ingår inte i procenten. Mer text ger inte fler poäng.</p></div> : <ul className={styles.criteria}>{assessment.criteria.map((criterion) => {
      const neutral = criterion.category === "trainable" || criterion.category === "excluded";
      const icon = neutral ? "info" : criterion.status === "fulfilled" ? "check" : criterion.status === "unfulfilled" ? "close" : "help";
      return <li key={criterion.id} data-status={criterion.status} data-neutral={neutral || undefined}><span className={styles.icon}><UiIcon name={icon} width="20" height="20" /></span><strong>{criterion.label}</strong><span className="candidate-criterion-status">{criterion.category === "trainable" ? "Kan läras på plats – påverkar inte matchgraden" : criterion.category === "excluded" ? "Används inte i matchningen" : criterion.category === "trait" ? `${STATUS[criterion.status]} · Självuppgivet – ingen verifierad personlighet eller personlighetspoäng` : criterion.status === "unknown" && criterion.evidence?.startsWith("Kan börja arbeta:") ? "Startdatum finns – bedöm om det passar ert önskemål" : STATUS[criterion.status]}{criterion.required ? " · Grundkrav" : ""}</span>{criterion.evidence && <blockquote><span>Självuppgivet belägg: </span>{criterion.evidence}</blockquote>}</li>;
    })}</ul>}</div>
    </>}
    {application && application.questions.length > 0 && <div className={`candidate-application-answers ${styles.answers}`}><h3>Ansökningsfrågor</h3>{application.questions.map((question) => <div key={question.id}><strong>{question.question}</strong><p>{application.answers[question.id]?.trim() || "Uppgift saknas"}</p></div>)}</div>}
    {followupMessage && <p role="status" className={`candidate-followup-notice ${styles.notice}`}>{followupMessage}</p>}
    {followups.length > 0 && <section className={`candidate-application-answers ${styles.answers}`}><h3>Individuella kompletteringar</h3><p>Skickade svar ingår i nästa uppdatering av matchningsunderlaget.</p>{followups.map((item) => <div key={item.id}><strong>{item.question}</strong><p>{item.status === "answered" ? item.answer : item.status === "skipped" ? "Uppgift saknas – kandidaten valde att inte svara" : "Frågan har skickats. Inväntar svar."}</p></div>)}</section>}
    {!unavailable && <CandidateAssessmentHistory jobId={jobId} youthId={youthUserId} revision={updatedAt} />}
    {!assessment && <p className={`candidate-assessment-note ${styles.meta}`}>{note}</p>}
  </section>;
}
