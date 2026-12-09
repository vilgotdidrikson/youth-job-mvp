"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";
import { RegistrationDocument } from "@/components/registration-document";
import styles from "./company-agreement.module.css";

export type Terms = { version: string; terms: string; acceptedAt: string | null };

type YouthTermsProps = { terms: Terms; onAccepted: () => void };

export function YouthTerms({ terms: initialTerms, onAccepted }: YouthTermsProps) {
  const [terms, setTerms] = useState<Terms | null>(initialTerms);
  const [approved, setApproved] = useState(false);
  const [retry, setRetry] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const busy = useRef(false);

  useEffect(() => {
    if (!retry) return;
    const request = new AbortController();
    getSupabaseClient().rpc("get_my_youth_terms").abortSignal(request.signal).then(({ data, error }) => {
      if (request.signal.aborted) return;
      if (error) setError("Villkoren kunde inte hämtas. Försök igen.");
      else if (!data || data.acceptedAt) onAccepted();
      else setTerms(data as Terms);
    }, () => {
      if (!request.signal.aborted) setError("Villkoren kunde inte hämtas. Försök igen.");
    });
    return () => request.abort();
  }, [onAccepted, retry]);

  function reload() {
    setTerms(null);
    setApproved(false);
    setError("");
    setRetry(count => count + 1);
  }

  async function accept(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || !terms || !approved) return;
    busy.current = true;
    setSaving(true);
    setError("");
    try {
      const { data, error } = await getSupabaseClient().rpc("accept_my_youth_terms", {
        p_version: terms.version, p_accepted: approved,
      });
      if (error?.code === "40001") {
        reload();
        setError("Nya villkor gäller. Läs dem innan du godkänner.");
        return;
      }
      if (error || !data?.acceptedAt || data.version !== terms.version) throw new Error();
      onAccepted();
    } catch {
      setError("Godkännandet kunde inte bekräftas. Försök igen.");
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }

  return <div className={styles.registration}>
    {error && <p role="alert">{error} <button type="button" className="secondary-btn" onClick={reload}>Hämta villkoren igen</button></p>}
    {terms ? <>
      <RegistrationDocument title="Ungdomsvillkoren" version={terms.version}><p className={styles.text}>{terms.terms}</p></RegistrationDocument>
      <form className={styles.form} onSubmit={accept}>
        <label><input type="checkbox" checked={approved} required disabled={saving} onChange={event => setApproved(event.target.checked)} /> Jag godkänner ungdomsvillkoren.</label>
        <button className="cta-btn" disabled={!approved || saving}>{saving ? "Sparar…" : "Godkänn och fortsätt"}</button>
      </form>
    </> : !error && <p role="status">Hämtar villkoren…</p>}
  </div>;
}
