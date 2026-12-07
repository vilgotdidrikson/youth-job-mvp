"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseClient } from "@/lib/supabase";
import { useSession } from "@/hooks/use-session";
import { readApplicationAiChoice, saveApplicationAiChoice } from "@/lib/application-ai-choice";
import styles from "./application-ai-preference.module.css";

/** The AI choice is made once, at signup or in settings. Each application takes it over; here it is only shown. */
export function ApplicationAiPreference({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void; disabled?: boolean }) {
  const { user } = useSession();
  const choice = readApplicationAiChoice(user?.user_metadata);
  useEffect(() => { if (checked !== choice) onChange(choice); }, [checked, choice, onChange]);
  return <p className={styles.status}>{choice ? "AI-analys är på för dina ansökningar." : "AI-analys är av för dina ansökningar."} <Link href="/profile?tab=settings">Ändra</Link></p>;
}

/** Account-level AI choice in the job seeker's settings. */
export function ApplicationAiSettings() {
  const { user } = useSession();
  const stored = readApplicationAiChoice(user?.user_metadata);
  const [value, setValue] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const current = value ?? stored;
  async function change(next: boolean) {
    if (busy) return;
    setBusy(true); setMessage("");
    try { setValue(await saveApplicationAiChoice(getSupabaseClient(), next)); setMessage(next ? "AI-analys är på för nya ansökningar." : "AI-analys är av för nya ansökningar."); }
    catch (error) { setMessage(error instanceof Error ? error.message : "AI-valet kunde inte sparas. Försök igen."); }
    finally { setBusy(false); }
  }
  return <section className={styles.settings} aria-labelledby="ai-choice-heading">
    <h2 id="ai-choice-heading">AI-analys av ansökningar</h2>
    <label className={styles.choice}><input type="checkbox" checked={current} disabled={busy || !user} onChange={event => void change(event.target.checked)} /><span>Jag godkänner att AI analyserar mitt CV, mina profiluppgifter och de svar jag delar när jag söker jobb.</span></label>
    <p>AI-analys är frivillig och kan underlätta arbetsgivarens rekrytering, eftersom de får en sammanfattning av hur din ansökan matchar jobbet. Valet gäller nya ansökningar. För en redan skickad ansökan väljer du Delat underlag under <Link href="/applications">Ansökningar</Link>. <Link href="/privacy#followups">Så används uppgifterna</Link>.</p>
    {message && <p role="status">{message}</p>}
  </section>;
}

export function ApplicationAiWithdrawal({ jobId }: { jobId: string }) {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    void (async () => {
      try {
        const { data, error } = await getSupabaseClient().rpc("my_application_ai_status", { p_job_id: jobId }).abortSignal(controller.signal);
        if (controller.signal.aborted) return;
        if (error || typeof data !== "boolean") throw new Error();
        setEnabled(data);
      } catch {
        if (!controller.signal.aborted) setMessage("AI-valet kunde inte läsas. Ladda om för att försöka igen.");
      }
    })();
    return () => controller.abort();
  }, [jobId]);

  async function withdraw() {
    setBusy(true);
    setMessage("");
    try {
      const { data, error } = await getSupabaseClient().rpc("withdraw_my_application_ai", { p_job_id: jobId });
      if (error || data !== false) throw new Error();
      setEnabled(false);
      setMessage("AI-analys är avstängd för den här ansökan. Ansökan är fortfarande skickad.");
    } catch {
      setMessage("Ändringen kunde inte bekräftas. Försök igen.");
    } finally {
      setBusy(false);
    }
  }

  return <details>
    <summary>AI-analys för den här ansökan</summary>
    <div>
      {enabled === true && <><p>AI-analys är på för den här ansökan. Du kan stänga av den och behålla din ansökan.</p><button type="button" className="secondary-btn" disabled={busy} onClick={() => void withdraw()}>{busy ? "Stänger av…" : "Stäng av AI-analys för den här ansökan"}</button></>}
      {message ? <p role="status">{message}</p> : enabled === null ? <p role="status">Hämtar AI-valet…</p> : enabled === false && <p>AI-analys är av för den här ansökan.</p>}
    </div>
  </details>;
}
