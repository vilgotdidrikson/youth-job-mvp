"use client";

import { useEffect, useRef, useState } from "react";
import { authenticatedHeaders } from "@/lib/api-client";
import type { CandidateAssessment } from "@/lib/candidate-assessment";
import { assessmentEvidenceCopy } from "@/lib/assessment-evidence-copy";
import { getSupabaseClient } from "@/lib/supabase";
import { subscribeVisibleRefresh } from "@/lib/visible-refresh";
import { assessmentDeadline, observeAssessment } from "@/lib/assessment-progress";

import { CandidateAssessmentHistory } from "./candidate-assessment-history";
import { UiIcon } from "./ui-icon";
import styles from "./candidate-assessment-panel.module.css";

const STATUS = { fulfilled: "Har stöd", unfulfilled: "Motsägs", unknown: "Underlag saknas" };

export function CandidateAssessmentPanel({ jobId, youthUserId }: { jobId: string; youthUserId: string }) {
  return <AssessmentPanel key={`${jobId}:${youthUserId}`} jobId={jobId} youthUserId={youthUserId} />;
}

function AssessmentPanel({ jobId, youthUserId }: { jobId: string; youthUserId: string }) {
  const [assessment, setAssessment] = useState<CandidateAssessment | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [pdfStatus, setPdfStatus] = useState("");
  const [temporary, setTemporary] = useState(false);
  const [followupMessage, setFollowupMessage] = useState("");
  const [automaticStatus, setAutomaticStatus] = useState("");
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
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
  useEffect(() => () => request.current?.abort(), []);
  const analyze = async () => {
    if (request.current) return;
    observer.current?.stop();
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
      const queued = Number(data.followups?.queued ?? 0);
      setFollowupMessage(queued === 1 ? "En ny kompletteringsfråga finns under Svar." : queued > 1 ? `${queued} nya kompletteringsfrågor finns under Svar.` : "");
    } catch (reason) {
      if (request.current === controller) setError(reason instanceof Error ? reason.message : "Kunde inte bedöma underlaget.");
    } finally {
      clearTimeout(timeout);
      if (request.current === controller) { setBusy(false); request.current = null; }
    }
  };
  const unavailable = automaticStatus === "unavailable";
  const counted = assessment?.criteria.filter(criterion => criterion.weight > 0) ?? [];
  const other = assessment?.criteria.filter(criterion => criterion.weight === 0) ?? [];
  const supported = counted.filter(criterion => criterion.status === "fulfilled").length;
  const unknown = counted.filter(criterion => criterion.status === "unknown").length;
  const contradicted = counted.length - supported - unknown;
  const status = busy ? "Beräknar…" : unavailable ? "Ingen AI-bedömning är tillgänglig för den här ansökan."
    : ["pending", "processing"].includes(automaticStatus) ? "Beräknar automatiskt…" : !error && !assessment ? "Hämtar bedömning…" : "";
  return <section className={styles.panel} aria-label="Matchningsunderlag" aria-busy={busy}>
    <header className={styles.head}>
      <h3><UiIcon name="sparkle" width="20" height="20" />Matchningsunderlag</h3>
      {!unavailable && <button type="button" className={styles.update} disabled={busy} onClick={() => void analyze()}>{busy ? "Beräknar…" : error || temporary ? "Försök igen" : assessment ? "Uppdatera" : "Visa bedömning"}</button>}
    </header>
    {status && <p role="status" className={styles.notice}>{status}</p>}
    {error && <p role="alert" className={styles.alert}>{error}{assessment ? " Senaste sparade underlaget visas." : ""}</p>}
    {pdfStatus === "unreadable" && <p role="status" className={styles.notice}>PDF-CV:t kunde inte läsas automatiskt. Du kan läsa det under CV.</p>}
    {temporary && pdfStatus !== "unreadable" && <p role="status" className={styles.notice}>Preliminärt underlag. Försök igen för att hämta hela bedömningen.</p>}
    {assessment?.inputStatus === "review_required" && <p role="status" className={styles.notice}>Vissa uppgifter behövde utelämnas. Läs ansökan för att granska dem.</p>}
    {assessment && <>
      {counted.length > 0 ? <>
        <div className={styles.summary}>
          <p><strong>{supported} av {counted.length}</strong> kriterier har stöd</p>
          {(unknown > 0 || contradicted > 0) && <ul aria-label="Övriga bedömda kriterier">
            {unknown > 0 && <li>{unknown} saknar underlag</li>}
            {contradicted > 0 && <li>{contradicted} motsägs</li>}
          </ul>}
        </div>
        <CriteriaList items={counted} />
      </> : <p className={styles.notice}>Annonsen har inga faktakriterier att bedöma.</p>}
      {other.length > 0 && <details className={styles.other}><summary>Övriga kriterier</summary><CriteriaList items={other} /></details>}
      <p className={styles.footnote}>Saknat underlag innebär ingen negativ bedömning. Ni fattar beslutet själva.</p>
    </>}
    {followupMessage && <p role="status" className={styles.notice}>{followupMessage}</p>}
    {!unavailable && <CandidateAssessmentHistory jobId={jobId} youthId={youthUserId} revision={updatedAt} />}
  </section>;
}

function CriteriaList({ items }: { items: CandidateAssessment["criteria"] }) {
  return <ul className={styles.criteria}>{items.map(criterion => {
    const neutral = criterion.weight === 0;
    const status = criterion.category === "trainable" ? "Kan läras på plats" : criterion.category === "excluded" ? "Ingår inte i bedömningen"
      : criterion.category === "trait" ? "Självuppgiven egenskap"
      : criterion.status === "unknown" && criterion.evidence?.startsWith("Kan börja arbeta:") ? "Granska startdatum" : STATUS[criterion.status];
    const icon = neutral ? "info" : criterion.status === "fulfilled" ? "check" : criterion.status === "unfulfilled" ? "close" : "help";
    return <li key={criterion.id} data-status={neutral ? "neutral" : criterion.status}>
      <span className={styles.icon}><UiIcon name={icon} width="18" height="18" /></span>
      <div>
        <div className={styles.criterionHeading}><strong>{criterion.label}</strong><span>{status}</span></div>
        {criterion.evidence && <blockquote>{assessmentEvidenceCopy(criterion.evidence)}</blockquote>}
      </div>
    </li>;
  })}</ul>;
}
