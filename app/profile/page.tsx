"use client";
import styles from "./profile-form.module.css";
import {SupportLinks} from "@/components/support-links";

import { useRecruitmentProfile } from "@/hooks/use-recruitment-profile";
import { completedProfileSections } from "@/lib/recruitment-profile";
import { useCvCompletion } from "@/hooks/use-cv-completion";
import { ModalDialog } from "@/components/modal-dialog";
import { RecruitmentProfileEditor } from "@/components/recruitment-profile-editor";

import { CompanyBillingSettings } from "@/components/company-billing-settings";
import { HireTestInvoices } from "@/components/hire-test-invoices";
import { BlockedContacts } from "@/components/blocked-contacts";

import { isFreeTextCv } from "@/lib/cv-method";
import { CvFactReview } from "@/components/cv-fact-review";
import { cvReviewSnapshot, hasApprovedCv } from "@/lib/cv-fact-review";
import { renderStructuredCv, structuredCvFromForm, type StructuredCvData } from "@/lib/structured-cv";
import Link from "next/link";
import { COMPANY_ROUTES, profileTabFromQuery, type ProfileTab } from "@/lib/company-navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { AuthGateMessage } from "@/components/auth-gate-message";
import { CompanyMatchProfileForm } from "@/components/company-match-profile-form";
import { createCvPdfFile, downloadPdfFile } from "@/lib/cv-pdf";
import { getYouthProfile, saveYouthContactDetails, saveReviewedCvToProfile } from "@/lib/onboarding";
import { openYouthDocument as openOwnedDocument } from "@/lib/open-youth-document";
import { uploadYouthDocument } from "@/lib/storage";
import { ExportAccountControl } from "@/components/export-account-control";
import { DeleteAccountControl } from "@/components/delete-account-control";
import { AccountSecuritySettings } from "@/components/account-security-settings";
import { JobIllustration } from "@/components/job-illustration";
import { ApplicationAiSettings } from "@/components/application-ai-preference";
import { UiIcon } from "@/components/ui-icon";
import { TabList } from "@/components/tab-list";
import { tabPanelProps } from "@/lib/tab-keyboard";
import { CompanyVerificationStatus } from "@/components/company-verification-status";
import { changeRequiresReverification, companyVerificationState, missingVerificationFields, organizationNumberForSave, parseOrganizationNumber, type VerificationProfileFields } from "@/lib/company-verification";
import { VerifiedJobBadge } from "@/components/verified-job-badge";
import { useVerifiedExperience } from "@/hooks/use-verified-experience";
import { withVerifiedExperience } from "@/lib/recruitment-types";
import "./profile.css";
import youthStyles from "./youth-profile.module.css";
import type { YouthDocument, YouthProfile } from "@/lib/types";

interface YouthProfileForm { name:string;dateOfBirth:string;address:string;postalCode:string;city:string }
const initialForm:YouthProfileForm={name:"",dateOfBirth:"",address:"",postalCode:"",city:""};
function mapProfileToForm(profile:YouthProfile|null,fallbackName:string):YouthProfileForm {
 return {name:profile?.full_name?.trim()||fallbackName,dateOfBirth:profile?.date_of_birth??"",address:profile?.address??"",postalCode:profile?.postal_code??"",city:profile?.city??""};
}


function ProfilePageContent() {
  const query=useSearchParams();
  const router = useRouter();
const { user, profile, loading, logout, status, error: sessionError } = useRequireAuth();
  const {cvCompleted} = useCvCompletion(user?.id,profile?.role === "youth");
  const recruitment = useRecruitmentProfile(profile?.role === "youth" ? user?.id : undefined);
  const verified = useVerifiedExperience(profile?.role === "youth" ? user?.id : undefined);

  const [form, setForm] = useState<YouthProfileForm>(initialForm);
  const [saving, setSaving] = useState(false);
  const [savedNote, setSavedNote] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [generatedCv, setGeneratedCv] = useState("");
  const [cvDocuments, setCvDocuments] = useState<YouthDocument[]>([]);
  const [editingCv, setEditingCv] = useState(false);
  const [cvEditText, setCvEditText] = useState("");
  const [cvStructured, setCvStructured] = useState<StructuredCvData | null>(null);
  const [storedCvStructured,setStoredCvStructured]=useState<StructuredCvData|null>(null);
  const [cvApproval, setCvApproval] = useState<string | null>(null);
  const cvApproved = cvStructured ? hasApprovedCv(cvApproval, cvEditText, cvStructured) : false;

  const requestedProfileTab = profileTabFromQuery(query.get("tab"), profile?.role === "company");
  const [profileTab, setProfileTab] = useState<ProfileTab>(requestedProfileTab);
  useEffect(() => { setProfileTab(requestedProfileTab); }, [requestedProfileTab]);
  const documentOpen = useRef<AbortController | null>(null);
  const [openedFrame,setFrame]=useState<"cv"|"general"|null>(null);
  const linkedCv = profile?.role === "youth" && requestedProfileTab === "work" && query.get("section") === "cv";
  const frame = linkedCv ? "cv" : openedFrame;
  useEffect(() => () => { documentOpen.current?.abort(); documentOpen.current = null; }, [user?.id, frame, profileTab]);
  const [frameBusy,setFrameBusy]=useState(false),[frameDirty,setFrameDirty]=useState(false);
  const [error, setError] = useState("");

  // ── company profile state ──────────────────────────────────
  const [companyName, setCompanyName] = useState("");
  const [companyCity, setCompanyCity] = useState("");
  const [companyIndustry, setCompanyIndustry] = useState("");
  const [companyDescription, setCompanyDescription] = useState("");
  const [companyOrganizationNumber, setCompanyOrganizationNumber] = useState("");
  const [companyAdministrator, setCompanyAdministrator] = useState("");
  const [organizationNumberTouched, setOrganizationNumberTouched] = useState(false);
  // Verification is derived from what the database stored, never from unsaved form input.
  const [savedCompany, setSavedCompany] = useState<VerificationProfileFields | null>(null);
  const [companyJobCount, setCompanyJobCount] = useState(0);
  const [loadedProfileKey, setLoadedProfileKey] = useState("");
  const [profileLoadError, setProfileLoadError] = useState("");
  const [profileLoadRetry, setProfileLoadRetry] = useState(0);
  const profileKey = `${user?.id ?? ""}:${profile?.role ?? ""}`;

  useEffect(() => {
    if (!user?.id || profile?.role !== "youth") return;
    let active = true;
    const refreshDocuments = () => { void getYouthProfile(user.id).then(data => { if (active) setCvDocuments(Array.isArray(data?.documents) ? data.documents : []); }).catch(() => {}); };
    window.addEventListener("mnw-recruitment-refresh", refreshDocuments);
    return () => { active = false; window.removeEventListener("mnw-recruitment-refresh", refreshDocuments); };
  }, [user?.id, profile?.role]);

  useEffect(() => {
    if (loading || !user || (profile?.role !== "company" && profile?.role !== "youth")) return;
    let active = true;
    const key = `${user.id}:${profile.role}`;
    setLoadedProfileKey("");
    setProfileLoadError("");
    void (async () => {
      try {
        if (profile.role === "company") {
          const { getSupabaseClient } = await import("@/lib/supabase");
          const supabase = getSupabaseClient();
          const [cpResult, jobsResult] = await Promise.all([
            supabase.from("company_profiles").select("*").eq("user_id", user.id).maybeSingle(),
            supabase.from("jobs").select("id").eq("company_user_id", user.id).eq("is_active", true),
          ]);
          if (cpResult.error) throw cpResult.error;
          if (jobsResult.error) throw jobsResult.error;
          if (!active) return;
          const cp = cpResult.data;
          setCompanyName(cp?.company_name ?? "");
          setCompanyCity(cp?.city ?? "");
          setCompanyIndustry(cp?.industry ?? "");
          setCompanyDescription(cp?.description ?? "");
          setCompanyOrganizationNumber(cp?.organization_number ?? "");
          setCompanyAdministrator(cp?.administrator ?? "");
          setSavedCompany(cp ?? null);
          setCompanyJobCount((jobsResult.data ?? []).length);
        } else {
          const youthProfile = await getYouthProfile(user.id);
          if (!active) return;
          setForm(mapProfileToForm(youthProfile, user.email?.split("@")[0] ?? ""));
          const cv = typeof youthProfile?.cv_text === "string" ? youthProfile.cv_text : "";
          setGeneratedCv(cv);
          setCvEditText(cv);
          setCvApproval(null);
          setCvStructured(youthProfile?.cv_structured ?? structuredCvFromForm({ full_name: youthProfile?.full_name ?? "", city: youthProfile?.city ?? "", work_experience: (youthProfile?.work_experience ?? []).join("\n"), education: (youthProfile?.education ?? []).join("\n"), languages: (youthProfile?.languages ?? []).join(", ") }));
          setStoredCvStructured(youthProfile?.cv_structured ?? structuredCvFromForm({ full_name: youthProfile?.full_name ?? "", city: youthProfile?.city ?? "", work_experience: (youthProfile?.work_experience ?? []).join("\n"), education: (youthProfile?.education ?? []).join("\n"), languages: (youthProfile?.languages ?? []).join(", ") }));
          setCvDocuments(Array.isArray(youthProfile?.documents) ? youthProfile.documents : []);
        }
        setError("");
        setLoadedProfileKey(key);
      } catch (loadError) {
        if (!active) return;
        setProfileLoadError(loadError instanceof Error ? loadError.message : "Kunde inte ladda profilen. Försök igen.");
      }
    })();
    return () => { active = false; };
  }, [loading, profile?.role, profileLoadRetry, user]);

  const completedSectionCount = completedProfileSections(recruitment.profile).length;

  const generatedCvDocument = cvDocuments.find((document) => document.type === "generated_cv");
  const uploadedCvDocument = cvDocuments.find((document) => document.type === "cv");
  const hasGeneratedCv = generatedCv.trim().length > 0;
  const hasCv = hasGeneratedCv || Boolean(uploadedCvDocument);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveYouthContactDetails(form);
      setSavedNote("Dina kontaktuppgifter är sparade.");
      setError("");
    } catch (saveError) {
      console.error("Failed to save youth profile.", saveError);
      setError(saveError instanceof Error ? saveError.message : "Kunde inte spara profilen.");
      setSavedNote("");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCv = async () => {
    if (!user?.id || !cvStructured) return;
    if (!cvApproved) { setError("Granska och godkänn CV-texten och profilfakta innan du sparar."); return; }
    setSaving(true);
    try {
      const pdfFile = await createCvPdfFile(cvEditText, form.name);
      const pdfUrl = await uploadYouthDocument(pdfFile);
      const savedCv = await saveReviewedCvToProfile(cvEditText, cvStructured, cvApproval, { name: pdfFile.name, url: pdfUrl, type: "generated_cv" });
      setGeneratedCv(cvEditText);
      setStoredCvStructured(cvStructured);
      setForm(mapProfileToForm(savedCv as YouthProfile, form.name));
      setSavedNote("CV och profilfakta sparade.");
      setCvDocuments(Array.isArray(savedCv.documents) ? savedCv.documents : []);
      setEditingCv(false);
      setError("");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Kunde inte spara CV.");
    } finally {
      setSaving(false);
    }
  };

  const handleCreatePdfForExistingCv = async () => {
    if (!user?.id || !generatedCv.trim()) return;
    setSaving(true);
    try {
      const pdfFile = await createCvPdfFile(generatedCv, form.name);
      const pdfUrl = await uploadYouthDocument(pdfFile);
      const updatedDocuments = [
        ...cvDocuments.filter((document) => document.type !== "generated_cv"),
        { name: pdfFile.name, url: pdfUrl, type: "generated_cv" as const },
      ];
      const supabase = (await import("@/lib/supabase")).getSupabaseClient();
      const { error: cvError } = await supabase
        .from("youth_profiles")
        .update({ documents: updatedDocuments, cv_generated: true })
        .eq("user_id", user.id);
      if (cvError) throw new Error(cvError.message);
      setCvDocuments(updatedDocuments);
      downloadPdfFile(pdfFile);
      setError("");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Kunde inte skapa PDF-versionen av ditt CV.");
    } finally {
      setSaving(false);
    }
  };

  const openYouthDocument = async (path: string) => {
    if (!user?.id || documentOpen.current) return;
    const controller = new AbortController(); documentOpen.current = controller;
    try {
      await openOwnedDocument({ subjectId: user.id, path, signal: controller.signal,
        openWindow: () => window.open("", "_blank"),
      });
    } catch (openError) {
      if (!controller.signal.aborted) setError(openError instanceof Error ? openError.message : "Kunde inte öppna dokumentet.");
    } finally { if (documentOpen.current === controller) documentOpen.current = null; }
  };

  const storedOrganizationNumber = savedCompany?.organization_number ?? "";
  const organizationNumberUnchanged = companyOrganizationNumber.replace(/[\s-]/g, "") === storedOrganizationNumber.replace(/[\s-]/g, "");
  // An approved company may keep a number stored before checksum validation existed.
  const organizationNumberCheck = !companyOrganizationNumber.trim() || (organizationNumberUnchanged && savedCompany?.verification_status === "verified")
    ? null
    : parseOrganizationNumber(companyOrganizationNumber);
  const organizationNumberError = organizationNumberCheck && !organizationNumberCheck.ok ? organizationNumberCheck.error : "";
  const reverificationNeeded = changeRequiresReverification(savedCompany, companyOrganizationNumber);

  const handleSaveCompanyProfile = async () => {
    if (!user?.id) return;
    // Bransch is required in onboarding and shown on the public company profile (F21).
    if (!companyIndustry.trim()) { setError("Ange företagets bransch."); return; }
    if (organizationNumberError) {
      setOrganizationNumberTouched(true);
      setError(organizationNumberError);
      return;
    }
    if (reverificationNeeded && !window.confirm("Om du ändrar organisationsnumret granskas företaget på nytt. Under granskningen kan ni inte granska kandidater, och nya annonser publiceras först efter nytt godkännande. Vill du spara ändringen?")) return;
    const organizationNumber = !companyOrganizationNumber.trim()
      ? null
      : organizationNumberCheck?.ok ? organizationNumberForSave(storedOrganizationNumber, organizationNumberCheck.value) : storedOrganizationNumber;
    const previousState = companyVerificationState(savedCompany);
    setSaving(true);
    setError("");
    try {
      const { getSupabaseClient } = await import("@/lib/supabase");
      const supabase = getSupabaseClient();
      const { data: stored, error: dbError } = await supabase
        .from("company_profiles")
        .update({
          company_name: companyName.trim(),
          organization_number: organizationNumber,
          administrator: companyAdministrator.trim(),
          city: companyCity.trim(),
          industry: companyIndustry.trim(),
          description: companyDescription.trim(),
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", user.id)
        .select("company_name, organization_number, administrator, verification_status, verification_submitted_at, verification_rejection_reason")
        .single();
      if (dbError || !stored) throw new Error(dbError?.message || "Kunde inte spara.");
      setSavedCompany(stored);
      setCompanyOrganizationNumber(stored.organization_number ?? "");
      setOrganizationNumberTouched(false);
      const nextState = companyVerificationState(stored);
      setSavedNote(nextState === "submitted" && previousState !== "submitted"
        ? "Uppgifterna är sparade och inskickade för granskning."
        : nextState === "missing"
          ? `Uppgifterna är sparade men inte inskickade. Saknas: ${missingVerificationFields(stored).join(", ")}.`
          : "Profil sparad.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Kunde inte spara.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    setError("");
    try {
      await logout();
      router.replace("/login");
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : "Kunde inte logga ut.");
      setLoggingOut(false);
    }
  };

  if (status !== "ready") return <AuthGateMessage status={status} error={sessionError} />;
  if (!user) return null;
  if ((profile?.role === "youth" || profile?.role === "company") && loadedProfileKey !== profileKey) return <main className="mobile-shell profile-page mnw-profile"><section className={youthStyles.card}>{profileLoadError ? <><h1>Profilen kunde inte hämtas</h1><p role="alert">{profileLoadError}</p><button type="button" className="secondary-btn" onClick={() => setProfileLoadRetry((value) => value + 1)}>Försök igen</button></> : <p role="status">Hämtar din profil…</p>}</section></main>;

  const accountSecurityCard = <AccountSecuritySettings userId={user.id} email={user.email} pendingEmail={user.new_email}/>;

  if (profile?.role === "company") {
    return <main className="mobile-shell mnw-company-profile">
      <header className="company-profile-header"><div className="company-profile-cover" aria-hidden="true"><JobIllustration id={user.id}/></div><div className="company-profile-identity"><span className="company-profile-avatar" aria-hidden="true">{(companyName || "?").trim().charAt(0).toUpperCase()}</span><div><h1>{companyName || "Ert företag"}</h1><span>{companyCity || "Plats ej angiven"}</span></div><button type="button" className="secondary-btn" onClick={() => setProfileTab("details")}>Redigera profil</button></div></header>
      <TabList id="company-profile" label="Delar av företagsprofilen" className="company-profile-tabs" items={[{value:"overview",label:"Översikt"},{value:"details",label:"Företagsuppgifter"},{value:"cv",label:"Matchprofil"},{value:"invoices",label:"Fakturor"},{value:"settings",label:"Inställningar"}]} value={profileTab} onChange={setProfileTab} />
      {error && <p role="alert" className="company-profile-message is-error">{error}</p>}
      {savedNote && <p role="status" className="company-profile-message">{savedNote}</p>}
      {profileTab === "overview" && <div className="company-profile-overview" {...tabPanelProps("company-profile", "overview")}><section className="card company-profile-about"><h2>Det här är {companyName || "ert företag"}</h2><p>{companyDescription || "Beskriv er verksamhet så att kandidater kan lära känna er. Lägg till en beskrivning under Företagsuppgifter."}</p><button type="button" className="company-profile-text-action" onClick={() => setProfileTab("details")}>Redigera företagsuppgifter <UiIcon name="arrow" width="16" /></button></section><aside><CompanyVerificationStatus profile={savedCompany} compact action={{ onClick: () => setProfileTab("details"), label: "Visa vad som krävs" }} /><Link className="card company-profile-job-count" href="/company?view=annonser"><strong>{companyJobCount}</strong><span>Aktiva annonser</span><UiIcon name="arrow" width="19" /></Link></aside><section className="card company-profile-culture"><UiIcon name="discover" width="25" /><div><h2>Vad gör er till en bra arbetsplats?</h2><p>Er matchprofil samlar kultur, värderingar och det ni erbjuder. Den återanvänds som grund för varje jobb.</p></div><button type="button" className="secondary-btn" onClick={() => setProfileTab("cv")}>Visa matchprofil</button></section></div>}
      {profileTab === "details" && <section className="company-profile-details" {...tabPanelProps("company-profile", "details")}><header><h2>Företagsuppgifter</h2><p>Uppgifterna hjälper kandidater att lära känna er och används för företagsverifieringen.</p></header>
        <CompanyVerificationStatus profile={savedCompany} />
        {/* Edit form */}
        <div className={`card company-profile-form ${styles.form}`}>
          <p className={styles.eyebrow}>Redigera profil</p>

          <label htmlFor="company-profile-name" >Företagsnamn</label>
          <input id="company-profile-name"
            className={styles.field}
            placeholder="T.ex. Bergströms Bageri AB"
            value={companyName}
            onChange={(e) => { setCompanyName(e.target.value); setSavedNote(""); }}
          />

          <label htmlFor="company-profile-city" >Stad</label>
          <input id="company-profile-city"
            className={styles.field}
            placeholder="T.ex. Stockholm"
            value={companyCity}
            onChange={(e) => { setCompanyCity(e.target.value); setSavedNote(""); }}
          />

          <label htmlFor="company-profile-industry" >Bransch</label>
          <input id="company-profile-industry"
            className={styles.field}
            placeholder="T.ex. Café och restaurang"
            required
            maxLength={80}
            value={companyIndustry}
            onChange={(e) => { setCompanyIndustry(e.target.value); setSavedNote(""); }}
          />

          <label htmlFor="company-profile-organization" >Organisationsnummer</label>
          <input id="company-profile-organization"
            className={styles.field}
            placeholder="XXXXXX-XXXX"
            inputMode="numeric"
            value={companyOrganizationNumber}
            aria-invalid={organizationNumberTouched && Boolean(organizationNumberError)}
            aria-describedby="company-profile-organization-help"
            onBlur={() => setOrganizationNumberTouched(true)}
            onChange={(e) => { setCompanyOrganizationNumber(e.target.value.replace(/[^0-9-]/g, "")); setSavedNote(""); }}
          />
          <div id="company-profile-organization-help" className="company-profile-field-help">
            {organizationNumberTouched && organizationNumberError && <p role="alert" className="is-error">{organizationNumberError}</p>}
            {reverificationNeeded && <p className="is-warning">Ändrat organisationsnummer skickas in för ny granskning när du sparar.</p>}
            <p>Krävs för verifieringen. Driver ni ett UF-företag anger ni UF-företagets eget organisationsnummer; utan ett eget nummer kan företaget inte verifieras ännu.</p>
          </div>

          <label htmlFor="company-profile-administrator" >Kontaktperson (administratör)</label>
          <input id="company-profile-administrator"
            className={styles.field}
            placeholder="För- och efternamn"
            autoComplete="name"
            value={companyAdministrator}
            onChange={(e) => { setCompanyAdministrator(e.target.value); setSavedNote(""); }}
          />

          <label htmlFor="company-profile-description" >Beskrivning</label>
          <textarea id="company-profile-description"
            rows={4}
            className={styles.description}
            placeholder="Beskriv er verksamhet kort..."
            value={companyDescription}
            onChange={(e) => { setCompanyDescription(e.target.value); setSavedNote(""); }}
          />

          <button
            type="button"
            className={`cta-btn ${styles.save}`}
            disabled={saving}
            onClick={() => void handleSaveCompanyProfile()}
          >
            {saving ? "Sparar..." : "Spara ändringar"}
          </button>
        </div>

      </section>}
      {profileTab === "cv" && <div {...tabPanelProps("company-profile", "cv")}><CompanyMatchProfileForm userId={user.id} /></div>}
      {profileTab === "invoices" && <div className="company-profile-settings" {...tabPanelProps("company-profile", "invoices")}><HireTestInvoices key={user.id} userId={user.id} companyView employment={query.get("employment") ?? undefined}/><CompanyBillingSettings userId={user.id}/></div>}
      {profileTab === "settings" && <div className="company-profile-settings" {...tabPanelProps("company-profile", "settings")}><section className="card company-profile-account"><h2>Ditt konto</h2><p>{user.email}</p><SupportLinks/><Link href={COMPANY_ROUTES.invoices}>Hantera fakturor och fakturauppgifter</Link></section>{accountSecurityCard}<BlockedContacts key={user.id} userId={user.id} /><section className="card company-profile-session"><h2>Kontoinställningar</h2><button type="button" className="secondary-btn" disabled={loggingOut} onClick={() => void handleLogout()}>{loggingOut ? "Loggar ut…" : "Logga ut"}</button><ExportAccountControl userId={user.id}/><DeleteAccountControl userId={user.id} email={user.email} role={profile.role} className="company-profile-delete"/></section></div>}
    </main>;
  }

  if (profile?.role === "private") {
    return <main className="mobile-shell mnw-private-account"><header className="private-account-heading"><span><UiIcon name="profile" width="28" height="28" /></span><div><p>Ditt konto</p><h1>Din profil</h1><p>Här hanterar du ditt konto och dina engångsjobb.</p></div></header>
      {error && <p role="alert" className="company-profile-message is-error">{error}</p>}{savedNote && <p role="status" className="company-profile-message">{savedNote}</p>}
      <div className="private-account-layout"><section className="card private-account-overview"><h2>Allt på ett ställe</h2><p>{user.email}</p><Link href="/private"><span><UiIcon name="briefcase" />Mina uppdrag</span><UiIcon name="arrow" width="18" /></Link><Link href="/chats"><span><UiIcon name="chat" />Mina chattar</span><UiIcon name="arrow" width="18" /></Link><SupportLinks/></section>
      <section className="private-account-security">{accountSecurityCard}<BlockedContacts key={user.id} userId={user.id} /><section className="card private-account-management"><h2>Kontohantering</h2><p>Logga ut när du är klar, eller avsluta ditt konto.</p><button type="button" className="secondary-btn" disabled={loggingOut} onClick={() => void handleLogout()}>{loggingOut ? "Loggar ut…" : "Logga ut"}</button><ExportAccountControl userId={user.id}/><DeleteAccountControl userId={user.id} email={user.email} role={profile.role} className="company-profile-delete"/></section></section></div></main>;
  }

  if (profile?.role !== "youth") {
    return (
      <main className="mobile-shell">
        <div className={`card ${styles.unavailable}`}>
          <h1 className={styles.unavailableTitle}>Den här profilsidan är för ungdomskonton</h1>
          <p className={styles.unavailableText}>Logga in med ett ungdomskonto för att bygga din jobbprofil.</p>
        </div>
      </main>
    );
  }

  const closeFrame=()=>{
    if(saving||frameBusy)return;
    if((frameDirty||editingCv)&&!window.confirm("Stäng utan att spara dina ändringar?"))return;
    if (linkedCv) {
      const current = new URL(window.location.href);
      current.searchParams.delete("section");
      window.history.replaceState(null, "", current);
    }
    setFrame(null);setFrameDirty(false);setEditingCv(false);setCvEditText(generatedCv);setCvStructured(storedCvStructured);setCvApproval(null);
  };
  const openFrame=(next:"cv"|"general")=>{setFrame(next);setFrameDirty(false);setError("");setSavedNote("");};
  return <main className="mobile-shell profile-page mnw-profile">
    <header className={youthStyles.compactHeader}><span className={youthStyles.smallAvatar}>{form.name.trim().charAt(0)||"?"}</span><div><p>Din profil</p><h1>{form.name||"Din profil"}</h1><span>{form.city||"Ort ej angiven"}</span></div><VerifiedJobBadge experiences={verified.items}/></header>
    <TabList id="profile" label="Profilens delar" className={youthStyles.tabs} items={[{value:"overview",label:"Översikt"},{value:"work",label:"Din jobbprofil"},{value:"settings",label:"Inställningar"}]} value={profileTab} onChange={setProfileTab}/>
    {error&&!frame&&<p role="alert" className={youthStyles.alert}>{error}</p>}{savedNote&&!frame&&<p role="status" className={youthStyles.success}>{savedNote}</p>}
    {profileTab==="overview"&&<div className={youthStyles.grid} {...tabPanelProps("profile","overview")}><section className={youthStyles.card}><span className={youthStyles.icon}><UiIcon name="profile"/></span><h2>Din jobbprofil, på ett ställe</h2><p>{hasCv||cvCompleted?"Ditt CV finns sparat. Övriga profildelar är frivilliga.":"Du kan upptäcka jobb nu och bygga din profil i din takt."}</p><div className={youthStyles.buttons}><Link className="cta-btn" href="/profile/build">Bygg / fortsätt min profil</Link><button className="secondary-btn" type="button" onClick={()=>setProfileTab("work")}>Visa min jobbprofil</button></div></section><section className={youthStyles.card}><h2>Dina genvägar</h2><Link className={youthStyles.shortcut} href="/swipe?saved=1"><UiIcon name="bookmark"/><span><strong>Sparade jobb</strong></span><UiIcon name="arrow" width="18"/></Link><Link className={youthStyles.shortcut} href="/applications"><UiIcon name="briefcase"/><span><strong>Dina ansökningar</strong></span><UiIcon name="arrow" width="18"/></Link><Link className={youthStyles.shortcut} href="/chats"><UiIcon name="chat"/><span><strong>Dina samtal</strong></span><UiIcon name="arrow" width="18"/></Link></section></div>}
    {profileTab==="work"&&<section className={youthStyles.jobProfile} {...tabPanelProps("profile","work")}><header><div><h2>Din jobbprofil</h2><p>Öppna en del för att se eller ändra den.</p></div><Link className="secondary-btn" href="/profile/build">Bygg steg för steg</Link></header><div className={youthStyles.jobProfileParts}>{([{key:"cv",title:"Mitt CV",description:hasCv?"Visa CV, redigera och öppna PDF":"Skapa ett CV eller ladda upp PDF",icon:"file"},{key:"general",title:"Min allmänna profil",description:`Vad jag söker, tillgänglighet och kunskaper · ${completedSectionCount} av 4 delar har uppgifter`,icon:"profile"}] as const).map(item=><button type="button" key={item.key} onClick={()=>openFrame(item.key)}><span className={youthStyles.icon}><UiIcon name={item.icon}/></span><span><strong>{item.title}</strong><small>{item.description}</small></span><UiIcon name="arrow" width="19"/></button>)}</div></section>}
    {profileTab === "settings" && <section className={youthStyles.panel} {...tabPanelProps("profile", "settings")}><section className={youthStyles.card}><h2>Ditt konto</h2><p className={youthStyles.muted}>{user.email}</p><SupportLinks/></section><section className={youthStyles.card}><ApplicationAiSettings/></section><details className={youthStyles.card}><summary>Kontaktuppgifter</summary><p className={youthStyles.muted}>Kontaktuppgifter sparas separat från CV och jobbönskemål. Ändrar du namn eller ort, kontrollera även ditt sparade CV.</p><div className={youthStyles.fields}>{([["name","Fullständigt namn","text"],["dateOfBirth","Födelsedatum","date"],["address","Adress","text"],["postalCode","Postnummer","text"],["city","Ort","text"]] as const).map(([field,label,type])=><label className={youthStyles.field} key={field}>{label}<input type={type} max={type === "date" ? new Date().toISOString().slice(0, 10) : undefined} disabled={saving} value={form[field]} onChange={event=>{setForm(current=>({...current,[field]:event.target.value}));setSavedNote("");}}/></label>)}</div><div className={youthStyles.buttons}><button className="cta-btn" disabled={saving} onClick={()=>void handleSave()}>{saving?"Sparar…":"Spara kontaktuppgifter"}</button></div></details><details className={youthStyles.card}><summary>E-post och lösenord</summary>{accountSecurityCard}</details><details className={youthStyles.card}><summary>Blockerade kontakter</summary><BlockedContacts key={user.id} userId={user.id}/></details><section className={youthStyles.card}><h2>Kontohantering</h2><div className={youthStyles.buttons}><button className="secondary-btn" disabled={loggingOut} onClick={() => void handleLogout()}>{loggingOut ? "Loggar ut…" : "Logga ut"}</button><ExportAccountControl userId={user.id}/><DeleteAccountControl userId={user.id} email={user.email} role={profile.role} className={`${youthStyles.danger} secondary-btn`}/></div></section></section>}
    {frame&&<ModalDialog label={frame==="cv"?"Mitt CV":"Min allmänna profil"} busy={saving||frameBusy} onClose={closeFrame} className={youthStyles.frame}><header className={youthStyles.frameHeading}><h2>{frame==="cv"?"Mitt CV":"Min allmänna profil"}</h2><button type="button" className="secondary-btn" disabled={saving||frameBusy} aria-label="Stäng profildelen" onClick={closeFrame}><UiIcon name="close"/></button></header>{error&&<p role="alert" className={youthStyles.alert}>{error}</p>}{savedNote&&<p role="status" className={youthStyles.success}>{savedNote}</p>}{frame==="cv"?<section className={`${youthStyles.card} ${youthStyles.panel}`}><div className={youthStyles.cardHeading}><h3>Ditt CV</h3><Link href={hasCv ? "/youth/cv/create?edit=1" : "/profile/build"} className="secondary-btn">{hasCv ? "Redigera i CV-byggaren" : "Skapa CV"}</Link></div>{hasGeneratedCv ? <><p className={youthStyles.muted}>Här är det CV du har sparat. Du kan redigera texten eller öppna en PDF.</p>{editingCv ? <><label className={youthStyles.field}>CV-text<textarea rows={14} disabled={saving} value={cvEditText} onChange={event => { setCvApproval(null); setCvEditText(event.target.value); }}/></label>{cvStructured && <CvFactReview text={cvEditText} cv={cvStructured} approved={cvApproved} disabled={saving}
      onApprove={(approved) => setCvApproval(approved ? cvReviewSnapshot(cvEditText, cvStructured) : null)}
      onSync={(cv) => { setCvApproval(null); setCvStructured(cv); }}
      onChange={(cv) => { setCvApproval(null); setCvStructured(cv); setCvEditText(renderStructuredCv(cv)); }} />}
      <div className={youthStyles.buttons}><button className="cta-btn" disabled={saving || !cvApproved} onClick={() => void handleSaveCv()}>{saving ? "Sparar…" : "Spara CV"}</button><button className="secondary-btn" disabled={saving} onClick={() => {setEditingCv(false);setCvStructured(storedCvStructured);setCvEditText(generatedCv);setCvApproval(null);}}>Avbryt</button></div></> : <><pre className={youthStyles.preview}>{withVerifiedExperience(generatedCv, verified.items)}</pre>{isFreeTextCv(generatedCv, storedCvStructured) ? <Link className={youthStyles.textlink} href="/youth/cv/create?edit=1">Redigera CV-text</Link> : <button className={youthStyles.textlink} onClick={() => {setCvApproval(null);setCvEditText(generatedCv);setEditingCv(true);}}>Redigera CV-text</button>}</>}<div className={youthStyles.buttons}>{generatedCvDocument ? <button className="secondary-btn" onClick={() => void openYouthDocument(generatedCvDocument.url)}>Öppna CV som PDF</button> : <button className="secondary-btn" disabled={saving} onClick={() => void handleCreatePdfForExistingCv()}>{saving ? "Skapar PDF…" : "Spara CV som PDF"}</button>}</div></> : uploadedCvDocument ? <><p className={youthStyles.muted}>Ditt uppladdade CV finns sparat som PDF.</p><button className="cta-btn" onClick={() => void openYouthDocument(uploadedCvDocument.url)}>Öppna mitt PDF-CV</button></> : <p className={youthStyles.muted}>Svara på enkla frågor eller ladda upp en PDF för att komma igång.</p>}</section>:<RecruitmentProfileEditor embedded onBusyChange={setFrameBusy} onDirtyChange={setFrameDirty}/>}</ModalDialog>}
  </main>;
}
export default function ProfilePage(){return <Suspense fallback={<main className="mobile-shell"><p role="status">Hämtar din profil…</p></main>}><ProfilePageContent/></Suspense>;}
