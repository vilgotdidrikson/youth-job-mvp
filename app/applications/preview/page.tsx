"use client";
import { CandidateRecruitmentNotice } from "@/components/recruitment-privacy-notice";
import { JobRequirementsInsight } from "@/components/job-requirements-insight";
import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { AuthGateMessage } from "@/components/auth-gate-message";
import { ApplicationAiPreference, ApplicationAiWithdrawal } from "@/components/application-ai-preference";
import { ApplicationDisclosureView } from "@/components/application-disclosure-view";
import { DisclosureLoadState } from "@/components/disclosure-load-state";
import { UiIcon } from "@/components/ui-icon";
import type { DisclosurePreview } from "@/lib/application-disclosure";
import { applicationDisclosureSaveRequest, verifyApplicationCorrectionReceipt } from "@/lib/application-correction";
import { getSupabaseClient } from "@/lib/supabase";
import { prepareApplication } from "@/lib/application-completions";
import { applicationSourceInput } from "@/lib/application-evidence";
import { createLatestRead, type ReadState } from "@/lib/latest-read";
import surfaces from "@/components/application-disclosure-view.module.css";
import styles from "./preview.module.css";

type PreviewResult = { withdrawn: true } | { withdrawn: false; sent: boolean; preview: DisclosurePreview };

function Preview() {
  const jobId = useSearchParams().get("job");
  const { user, profile, status, error } = useRequireAuth();
  if (status !== "ready") return <AuthGateMessage status={status} error={error} />;
  if (profile?.role !== "youth") return <main className={styles.page}><p>Förhandsvisningen är för ungdomskonton.</p></main>;
  if (!jobId) return <main className={styles.page}><h1>Välj en ansökan</h1><Link href="/applications">Till mina ansökningar</Link></main>;
  return <DisclosurePreviewContent key={JSON.stringify([user!.id, jobId])} jobId={jobId} youthId={user!.id} />;
}

function DisclosurePreviewContent({ jobId, youthId }: { jobId: string; youthId: string }) {
  const router = useRouter();
  const [state, setState] = useState<ReadState<PreviewResult>>({ status: "loading" });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const previous = useRef<PreviewResult | null>(null);
  const ready = useRef<PreviewResult | null>(null);
  const mounted = useRef(false);
  const saveInFlight = useRef(false);
  const selection = useRef<string[] | undefined>(undefined);
  const reader = useRef<ReturnType<typeof createLatestRead<PreviewResult, string[] | undefined>> | null>(null);
  useEffect(() => {
    mounted.current = true;
    const current = createLatestRead<PreviewResult, string[] | undefined>({
      read: async (selected, signal) => {
        const client = getSupabaseClient();
        const { data: application, error: statusError } = await client.from("application_completions")
          .select("status").eq("job_id", jobId).eq("youth_user_id", youthId).abortSignal(signal).maybeSingle();
        if (statusError) throw new Error("Ansökningsstatus kunde inte hämtas");
        if (application?.status === "withdrawn") return { withdrawn: true };
        const { data, error } = await client.rpc("get_my_application_correction_preview", {
          p_job_id: jobId, ...(selected !== undefined ? { p_selection: selected } : {}),
        }).abortSignal(signal);
        if (error || !data || data.packet?.job_id !== jobId || data.packet?.youth_user_id !== youthId) throw new Error("Underlag saknas");
        return { withdrawn: false, sent: application?.status === "submitted", preview: data as DisclosurePreview };
      },
      update: next => {
        ready.current = next.status === "ready" ? next.value : null;
        if (next.status === "ready") previous.current = next.value;
        setState(next);
      },
      errorMessage: "Underlaget kunde inte hämtas. Kontrollera anslutningen och försök igen.",
    });
    reader.current = current;
    void current.load(selection.current);
    return () => { mounted.current = false; ready.current = null; current.stop(); reader.current = null; };
  }, [jobId, youthId]);

  const load = (selected?: string[]) => {
    if (saveInFlight.current) return;
    selection.current = selected === undefined ? undefined : [...selected];
    setSaveError("");
    void reader.current?.load(selection.current);
  };
  const [aiConsent, setAiConsent] = useState(false);
  const save = async () => {
    if (!mounted.current || saveInFlight.current || state.status !== "ready" || state.value.withdrawn || ready.current !== state.value) return;
    const { preview, sent } = state.value;
    saveInFlight.current = true;
    setSaving(true); setSaveError("");
    try {
      if (!preview.is_saved) {
        const request = applicationDisclosureSaveRequest(jobId, preview, sent, youthId);
        const { data, error } = await getSupabaseClient().rpc(request.name, request.args);
        if (error) throw new Error(error.message);
        if (sent) verifyApplicationCorrectionReceipt(data, jobId, youthId, preview.base_revision!);
      }
      // Do not start a new submission after navigating away or switching account.
      if (!mounted.current) return;
      if (!sent) await prepareApplication(jobId, aiConsent);
      if (!mounted.current) return;
      window.dispatchEvent(new Event("mnw-navigation-refresh"));
      router.push(`/applications?job=${encodeURIComponent(jobId)}`);
    } catch (reason) {
      if (mounted.current) setSaveError(reason instanceof Error ? reason.message : "Ändringen kunde inte sparas.");
    } finally {
      saveInFlight.current = false;
      if (mounted.current) setSaving(false);
    }
  };

  const display = state.status === "ready" ? state.value : previous.current;
  if (!display) return <main className={styles.page}>
    <Link href="/applications">Till mina ansökningar</Link><h1>Det här delar du med företaget</h1>
    <DisclosureLoadState error={state.status === "error" ? state.message : undefined} retry={() => void reader.current?.load(selection.current)} />
  </main>;
  if (display.withdrawn) return <main className={styles.page}><h1>Ansökan är återkallad</h1><p>Den skickas inte igen automatiskt. En eventuell match är avslutad och chatten är skrivskyddad.</p><Link href="/applications">Till mina ansökningar</Link></main>;
  const { preview, sent } = display;
  const selectedKeys = selection.current ?? preview.selected_keys;
  const toggleOption = (key: string, checked: boolean) => {
    const current = selection.current ?? preview.selected_keys;
    load(checked ? [...new Set([...current, key])] : current.filter(item => item !== key));
  };
  return <main className={styles.page}>
    <Link className={styles.back} href={sent ? "/applications" : `/jobb/${encodeURIComponent(jobId)}`}><UiIcon name="chevron-left" width="18" />{sent ? "Till mina ansökningar" : "Tillbaka till annonsen"}</Link>
    <header className={styles.heading}>
      <h1>Det här delar du med företaget</h1>
      <p>CV och praktiska uppgifter ingår. Du väljer vilka extra profiluppgifter som delas. Privata utkast och samtal delas inte med företaget.</p>
    </header>
    {state.status === "loading" && <p role="status">Uppdaterar förhandsvisningen…</p>}
    {state.status === "error" && <DisclosureLoadState error={state.message} retry={() => void reader.current?.load(selection.current)} />}
    {saveError && <div className={`${styles.error} ${surfaces.root}`}><p role="alert">{saveError}</p><button type="button" className={surfaces.cvButton} disabled={saving} onClick={() => load(selection.current)}>Hämta aktuellt underlag</button></div>}
    {preview.is_saved && <section className={styles.saved}>
      <div>
        <h2>Sparad delning</h2>
        <p>Underlaget nedan är det som företaget får. Profiländringar delas först när du väljer att uppdatera underlaget.</p>
      </div>
      <button type="button" className="secondary-btn" disabled={saving || state.status === "loading"} onClick={() => load([])}>Uppdatera från min profil<UiIcon name="arrow" width="18" /></button>
    </section>}
    <ApplicationDisclosureView packet={preview.packet} youthPreview />
    {!sent && <CandidateRecruitmentNotice key={jobId} jobId={jobId} />}
    {!sent && <ApplicationAiPreference checked={aiConsent} onChange={setAiConsent} disabled={saving} />}
    {!preview.is_saved && <fieldset className={styles.options} disabled={saving} aria-busy={state.status === "loading"}>
      <legend>Extra uppgifter att dela</legend>
      {preview.options.length ? preview.options.map(option => <label key={option.key} className={styles.option}>
        <input type="checkbox" checked={selectedKeys.includes(option.key)} onChange={event => toggleOption(option.key, event.target.checked)} />
        <span><strong>{option.label}</strong><span>{option.text}</span></span>
      </label>) : <p>Inga ytterligare profiluppgifter finns att välja.</p>}
    </fieldset>}
    <section className={styles.disclosures} aria-label="Annons och AI-analys">
      <JobRequirementsInsight jobId={jobId} />
      {sent && <ApplicationAiWithdrawal jobId={jobId} />}
      <details>
        <summary>Vilka källuppgifter används i matchningen?</summary>
        <div>
          <p>Matchningen utgår från ditt granskade CV, sparade profilfakta och delade svar. Om du har angett postnummer används ett ungefärligt avstånd mellan postorten och arbetsorten. Din adress ingår inte. Källuppgifterna rensas före AI-anrop.</p>
          <p>Företaget ser underlaget du delar ovan. Här ser du dina källuppgifter utan individuellt AI-betyg.</p>
          <pre>{applicationSourceInput(preview.matching_input)}</pre>
        </div>
      </details>
    </section>
    {sent && <section className={styles.corrections}>
      <h2>Rätta uppgifter</h2>
      <p>Företaget får en notis om du delar ett rättat underlag. Tidigare AI-bedömningar hör till den äldre versionen och dina andra ansökningar påverkas inte.</p>
      <div className={styles.correctionLinks}><Link href="/profile">Rätta min profil eller mitt CV</Link><Link href="/account/privacy-requests">Begär hjälp med en rättelse</Link></div>
    </section>}
    {!sent && <p className={styles.note}>Om du väljer AI-bedömning kan ett AI-underlag hjälpa företaget att läsa ansökan. Företaget fattar rekryteringsbeslutet. <Link href="/privacy#profile-data">Så används dina uppgifter</Link>.</p>}
    {preview.packet.cv.documents.length > 0 && <p className={styles.note}>Kontrollera kontaktuppgifter i originalfilen. En borttagen fil kan bli otillgänglig och en ny fil delas först när du uppdaterar underlaget.</p>}
    <footer className={styles.actions}><button type="button" className="cta-btn" disabled={saving || state.status !== "ready"} aria-busy={saving} onClick={() => void save()}>{saving ? "Sparar…" : sent ? (preview.is_saved ? "Till mina ansökningar" : "Spara uppdaterad delning") : "Dela underlaget och skicka ansökan"}</button></footer>
  </main>;
}
export default function Page() { return <Suspense fallback={<main className={styles.page}><p role="status">Laddar…</p></main>}><Preview /></Suspense>; }
