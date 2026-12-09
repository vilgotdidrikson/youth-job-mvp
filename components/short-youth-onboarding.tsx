"use client";

import { BrandLogo } from "@/components/brand-logo";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/hooks/use-session";
import { MISSING_FULL_NAME_MESSAGE, normalizeFullName, saveYouthAccountDetails } from "@/lib/onboarding";
import { getYouthFlowState } from "@/lib/youth-job-flow";
import Link from "next/link";
import { YouthTerms, type Terms } from "@/components/youth-terms";
import { UiIcon } from "@/components/ui-icon";
import "@/app/onboarding-design.css";
import { getSupabaseClient } from "@/lib/supabase";

type Form = { fullName: string; dateOfBirth: string; city: string; postalCode: string };
const emptyForm: Form = { fullName: "", dateOfBirth: "", city: "", postalCode: "" };

export function ShortYouthOnboarding() {
  const { user, profile, loading, logout } = useSession();
  const router = useRouter();
  const [form, setForm] = useState<Form>(emptyForm);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [switching, setSwitching] = useState(false);
  const [terms, setTerms] = useState<Terms | null>(null);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const finishTerms = useCallback(() => {
    if (onboardingComplete) router.replace("/swipe");
    else setTerms(null);
  }, [onboardingComplete, router]);

  useEffect(() => {
    if (loading) return;
    if (!user) { router.replace("/login"); return; }
    if (profile?.role === "company") { router.replace("/company?view=swipe"); return; }
    if (profile?.role === "private") { router.replace("/private"); return; }
    if (profile?.role !== "youth") return;
    const request = new AbortController();
    void (async () => {
      try {
        const db = getSupabaseClient();
        const [state, result, legal] = await Promise.all([
          getYouthFlowState(user.id),
          db.from("youth_profiles").select("full_name, date_of_birth, city, postal_code").eq("user_id", user.id).abortSignal(request.signal).maybeSingle(),
          db.rpc("get_my_youth_terms").abortSignal(request.signal),
        ]);
        if (request.signal.aborted) return;
        if (result.error || legal.error) throw new Error();
        const currentTerms = legal.data as Terms | null;
        if (state.shortOnboardingCompleted && (!currentTerms || currentTerms.acceptedAt)) {
          router.replace("/swipe");
          return;
        }
        const data = result.data;
        setOnboardingComplete(state.shortOnboardingCompleted);
        setTerms(currentTerms?.acceptedAt ? null : currentTerms);
        setForm({ fullName: data?.full_name ?? "", dateOfBirth: data?.date_of_birth ?? "", city: data?.city ?? "", postalCode: data?.postal_code ?? "" });
        setReady(true);
      } catch {
        if (!request.signal.aborted) setLoadError(true);
      }
    })();
    return () => request.abort();
  }, [attempt, loading, profile?.role, router, user]);

  const save = async (submittedForm: Form) => {
    const name = normalizeFullName(submittedForm.fullName);
    if (!name) { setError(MISSING_FULL_NAME_MESSAGE); setStep(0); return; }
    if (!submittedForm.dateOfBirth || !submittedForm.city.trim() || !submittedForm.postalCode.trim()) { setError("Fyll i födelsedatum, ort och postnummer för att fortsätta."); setStep(1); return; }
    const postalCode = submittedForm.postalCode.trim();
    if (!/^\d{3} ?\d{2}$/.test(postalCode)) { setError("Ange ett postnummer med fem siffror, till exempel 123 45."); return; }
    setSaving(true); setError("");
    try {
      await saveYouthAccountDetails({ full_name: name, date_of_birth: submittedForm.dateOfBirth, city: submittedForm.city, postal_code: postalCode, address: "", additional_addresses: [] });
      const { error: updateError } = await getSupabaseClient().from("youth_profiles").update({ short_onboarding_completed: true }).eq("user_id", user?.id);
      if (updateError) throw new Error(updateError.message);
      router.replace("/profile/build?welcome=1");
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Kunde inte spara dina uppgifter."); }
    finally { setSaving(false); }
  };

  // /login sends a signed-in user back here, so leave this session before switching account.
  const switchToLogin = async () => {
    setSwitching(true);
    try {
      await logout();
      router.replace("/login");
    } catch {
      setError("Kunde inte logga ut. Kontrollera anslutningen och försök igen.");
      setSwitching(false);
    }
  };

  const name = normalizeFullName(form.fullName);
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map(part => part[0]?.toUpperCase()).join("");
  const age = ageFrom(form.dateOfBirth);
  const facts = [age === null ? "" : `${age} år`, form.city.trim()].filter(Boolean).join(", ");
  const rows: Array<[string, string]> = [["Födelsedatum", form.dateOfBirth], ["Ort", form.city.trim()], ["Postnummer", form.postalCode.trim()]];

  if (loadError) return <main className="mnw-onboarding">
    <p role="alert">Dina registreringsuppgifter kunde inte hämtas.</p>
    <button className="secondary-btn" onClick={() => { setLoadError(false); setAttempt(current => current + 1); }}>Försök igen</button>
  </main>;
  if (terms && user) return <main className="mnw-onboarding">
    <header className="mnw-onboarding-top"><Link href="/" className="mnw-onboarding-brand"><BrandLogo/></Link></header>
    <div className="mnw-onboarding-layout mnw-onboarding-terms-layout">
      <section className="mnw-onboarding-card">
        <p className="mnw-onboarding-step">Kontoregistrering</p>
        <h1>Godkänn ungdomsvillkoren</h1>
        <YouthTerms key={user.id} terms={terms} onAccepted={finishTerms} />
      </section>
    </div>
  </main>;
  if (!ready) return <main className="mnw-onboarding"><p role="status" className="mnw-onboarding-loading">Hämtar dina uppgifter…</p></main>;
  return <main className="mnw-onboarding"><header className="mnw-onboarding-top"><Link href="/" className="mnw-onboarding-brand"><BrandLogo/></Link><p className="mnw-onboarding-switch"><span>Har du redan ett konto?</span><button type="button" disabled={switching || saving} onClick={() => void switchToLogin()}>Logga in</button></p></header><div className="mnw-onboarding-layout"><section className="mnw-onboarding-card"><p className="mnw-onboarding-step">{step === 0 ? "Om dig" : "Din plats"}, steg {step + 1} av 2</p><div className="mnw-onboarding-progress" role="progressbar" aria-label="Onboarding" aria-valuemin={0} aria-valuemax={2} aria-valuenow={step + 1}><span style={{width:`${(step + 1) * 50}%`}}/></div><h1>{step === 0 ? "Vad heter du?" : "Var vill du börja?"}</h1><p className="mnw-onboarding-lead">{step === 0 ? "Börja med ditt fullständiga namn och födelsedatum." : "Ort och postnummer hjälper oss att visa jobb som passar dig."}</p>
    <form onSubmit={event => {event.preventDefault();if(saving)return;const values=new FormData(event.currentTarget);const submittedForm=step === 0 ? {...form,fullName:String(values.get("fullName") ?? ""),dateOfBirth:String(values.get("dateOfBirth") ?? "")} : {...form,city:String(values.get("city") ?? ""),postalCode:String(values.get("postalCode") ?? "")};setForm(submittedForm);if(step === 0){if(normalizeFullName(submittedForm.fullName) && submittedForm.dateOfBirth){setError("");setStep(1);}else setError("Fyll i fullständigt namn och födelsedatum.");}else void save(submittedForm);}}>
    {step === 0 ? <><label>Fullständigt namn<input name="fullName" value={form.fullName} onChange={event => setForm({...form,fullName:event.target.value})} autoComplete="name" placeholder="Förnamn och efternamn" autoFocus required/></label><label>Födelsedatum<input name="dateOfBirth" type="date" max={new Date().toISOString().slice(0, 10)} value={form.dateOfBirth} onChange={event => setForm({...form,dateOfBirth:event.target.value})} autoComplete="bday" required/></label></> : <><label>Ort<input name="city" value={form.city} onChange={event => setForm({...form,city:event.target.value})} autoComplete="address-level2" placeholder="Till exempel Stockholm" autoFocus required/></label><label>Postnummer<input name="postalCode" inputMode="numeric" value={form.postalCode} onChange={event => setForm({...form,postalCode:event.target.value})} autoComplete="postal-code" placeholder="123 45" required/></label></>}
    {error && <p className="mnw-onboarding-error" role="alert">{error}</p>}
    <footer>{step > 0 && <button className="mnw-onboarding-back" type="button" disabled={saving} onClick={() => {setError("");setStep(0);}}><UiIcon name="chevron-left" width="18"/>Tillbaka</button>}<button className="cta-btn" type="submit" disabled={saving}>{saving ? "Sparar…" : step === 0 ? "Fortsätt" : "Spara och fortsätt"}<UiIcon name="arrow" width="18"/></button></footer></form></section>
    <aside className="mnw-onboarding-preview" aria-label="Din profil hittills"><div className="mnw-onboarding-person"><span aria-hidden="true">{initials || <UiIcon name="profile" width="22"/>}</span><div><strong>{name || "Ditt namn"}</strong><small>{facts || "Ålder och ort"}</small></div></div><dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd data-empty={value ? undefined : "true"}>{value || "Inte ifyllt"}</dd></div>)}</dl></aside></div></main>;
}

function ageFrom(dateOfBirth: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateOfBirth)) return null;
  const [year, month, day] = dateOfBirth.split("-").map(Number);
  const today = new Date();
  const age = today.getFullYear() - year - (today.getMonth() + 1 < month || (today.getMonth() + 1 === month && today.getDate() < day) ? 1 : 0);
  return age >= 0 && age < 120 ? age : null;
}
