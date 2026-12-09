"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";
import { RegistrationDocument } from "@/components/registration-document";
import styles from "./company-agreement.module.css";

type Agreement = {
  version: string;
  agreement: string;
  annex: string;
  acceptedAt: string | null;
  endedAt: string | null;
  representative: string | null;
  representativeRole: string | null;
  acceptedCompanyName: string | null;
  acceptedOrganizationNumber: string | null;
  companyName: string | null;
  organizationNumber: string | null;
};

function downloadAgreement(document: Agreement) {
  const identity = [
    document.acceptedCompanyName, document.acceptedOrganizationNumber,
    document.representative, document.representativeRole, document.acceptedAt,
  ].filter(Boolean);
  const text = [`Version ${document.version}`, ...identity, "", document.agreement, "", document.annex].join("\n");
  const download = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
  const link = window.document.createElement("a");
  link.href = download;
  link.download = "matchnwork-foretagsavtal.txt";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(download), 1000);
}

export function CompanyAgreement({ onAccepted }: { onAccepted: () => void }) {
  const [agreement, setAgreement] = useState<Agreement | null>(null);
  const [retry, setRetry] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [checked, setChecked] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    const request = new AbortController();
    getSupabaseClient().rpc("get_my_company_agreement")
      .abortSignal(request.signal).then(({ data, error }) => {
        if (request.signal.aborted) return;
        setLoading(false);
        if (error || !data) {
          setError("Företagsavtalet kunde inte hämtas. Försök igen.");
          return;
        }
        setAgreement(data as Agreement | null);
      }, () => {
        if (request.signal.aborted) return;
        setLoading(false);
        setError("Företagsavtalet kunde inte hämtas. Försök igen.");
      });
    return () => request.abort();
  }, [retry]);

  function reload() {
    setChecked(false);
    setAuthorized(false);
    setError("");
    setLoading(true);
    setAgreement(null);
    setRetry(count => count + 1);
  }

  async function accept(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || !agreement || !checked || !authorized) return;
    const fields = new FormData(event.currentTarget);
    busy.current = true;
    setSaving(true);
    setError("");
    try {
      const { data, error } = await getSupabaseClient().rpc("accept_my_company_agreement", {
        p_version: agreement.version,
        p_representative: fields.get("representative"),
        p_role: fields.get("role"),
        p_agreement: checked,
        p_authority: authorized,
      });
      if (error?.code === "40001") {
        reload();
        setError("En ny avtalsversion gäller. Läs den innan du godkänner.");
        return;
      }
      if (error || data?.version !== agreement.version || !data?.acceptedAt || data?.endedAt) {
        throw new Error();
      }
      setAgreement(data as Agreement);
    } catch {
      setError("Godkännandet kunde inte bekräftas. Kontrollera att e-postadressen är verifierad och företagsuppgifterna är ifyllda.");
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }

  return <div className={styles.registration}>
    <h1>Företagsavtal</h1>
    {error && <p role="alert">{error} <button type="button" className="secondary-btn" onClick={reload}>Hämta avtalet igen</button></p>}
    {loading && <p role="status">Hämtar avtalet…</p>}
    {agreement && !loading && <>
      <p>{agreement.companyName} · {agreement.organizationNumber}</p>
      <RegistrationDocument title="Företagsavtalet och dataskyddsbilagan" version={agreement.version}>
        <div className={styles.text}>{agreement.agreement}</div>
        <div className={styles.text}>{agreement.annex}</div>
      </RegistrationDocument>
      {agreement.acceptedAt && !agreement.endedAt && agreement.acceptedOrganizationNumber === agreement.organizationNumber?.replaceAll("-", "") ? <>
        <p role="status">Godkänt {new Date(agreement.acceptedAt).toLocaleDateString("sv-SE")} av {agreement.representative}.</p>
        <button type="button" className="secondary-btn" onClick={() => downloadAgreement(agreement)}>Spara avtalskopia</button>
        <button type="button" className="cta-btn" onClick={onAccepted}>Fortsätt</button>
      </> : <form key={agreement.version} className={styles.form} onSubmit={accept}>
        <label>Företrädarens namn<input name="representative" autoComplete="name" required maxLength={120} disabled={saving} /></label>
        <label>Företrädarens roll<input name="role" autoComplete="organization-title" required maxLength={120} disabled={saving} /></label>
        <label><input type="checkbox" checked={checked} required disabled={saving} onChange={event => setChecked(event.target.checked)} /> Jag godkänner företagsavtalet och dataskyddsbilagan.</label>
        <label><input type="checkbox" checked={authorized} required disabled={saving} onChange={event => setAuthorized(event.target.checked)} /> Jag har behörighet att företräda företaget.</label>
        <button className="cta-btn" disabled={!checked || !authorized || saving}>{saving ? "Sparar…" : "Godkänn avtalet"}</button>
      </form>}
    </>}
  </div>;
}
