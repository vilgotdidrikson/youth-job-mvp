"use client";
import { CandidateRecruitmentNotice } from "@/components/recruitment-privacy-notice";
import { ApplicationAiPreference } from "@/components/application-ai-preference";
import { jobReturnLink } from "@/lib/product-copy";
import { benefitItems, mergeBenefits } from "@/lib/job-benefits";
import { getJobWorkplaces, jobCities, workplaceLabel } from "@/lib/job-workplaces";
import { WorkplacePreference } from "@/components/workplace-preference";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getJobById } from "@/lib/jobs";
import { useSession } from "@/hooks/use-session";
import { useCvCompletion } from "@/hooks/use-cv-completion";
import { getSupabaseClient } from "@/lib/supabase";
import { saveApplicationDraft, setJobSaved } from "@/lib/youth-job-flow";
import { prepareApplication } from "@/lib/application-completions";
import { savedInterestAction } from "@/lib/application-overview";
import type { JobPost } from "@/lib/types";
import { ReportDialog } from "@/components/report-dialog";
import { JobCompanyCard } from "@/components/job-company-card";
import { localIsoDate, practicalFacts } from "@/lib/job-practical";
import { UiIcon } from "@/components/ui-icon";
import { JobIllustration } from "@/components/job-illustration";
import styles from "./job-detail.module.css";

const listItems = (value: string) => value.split(/[,\n]+/).map(item => item.trim()).filter(Boolean);
function ageRequirement(job: JobPost) {
  if (job.min_age == null && job.max_age == null) return null;
  if (job.min_age != null && job.max_age != null) return `${job.min_age}–${job.max_age} år`;
  return job.min_age != null ? `Minst ${job.min_age} år` : `Högst ${job.max_age} år`;
}

export default function JobDetailPage() {
  const cvDialog = useRef<HTMLDialogElement>(null);
  const params = useParams<{ jobId: string }>();
  const { user, profile, loading: sessionLoading } = useSession();
  const back = jobReturnLink(profile?.role);
  const { cvCompleted, cvLoading } = useCvCompletion(user?.id, profile?.role === "youth");
  const [job, setJob] = useState<JobPost | null>(null);
  const [detailKey, setDetailKey] = useState("");
  const [error, setError] = useState("");
  const [aiKey, setAiKey] = useState("");
  const requestKey = user ? `${user.id}:${params.jobId}` : "";
  const [hasDraft, setHasDraft] = useState(false);
  const [withdrawn, setWithdrawn] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false), [needsCompletion, setNeedsCompletion] = useState(false);
  const [saved, setSaved] = useState(false), [showCvPrompt, setShowCvPrompt] = useState(false), [actionError, setActionError] = useState("");
  const [busy, setBusy] = useState(false), [loadedJobId, setLoadedJobId] = useState("");
  useEffect(() => {
    if (sessionLoading || !user) return;
    let active = true;
    void getJobById(params.jobId).then(result => {
      if (!active) return;
      setJob(result);
      setError("");
    }).catch(reason => {
      if (!active) return;
      setJob(null);
      setError(reason instanceof Error ? reason.message : "Kunde inte hämta annonsen.");
    }).finally(() => { if (active) setDetailKey(requestKey); });
    return () => { active = false; };
  }, [params.jobId, requestKey, sessionLoading, user]);
  useEffect(() => {
    if (!user || profile?.role !== "youth") return;
    let active = true;
    void Promise.all([
      getSupabaseClient().from("swipe_actions").select("decision").eq("youth_user_id", user.id).eq("job_id", params.jobId).eq("decision", "interested").maybeSingle(),
      getSupabaseClient().from("application_completions").select("status").eq("youth_user_id", user.id).eq("job_id", params.jobId).maybeSingle(),
      getSupabaseClient().from("youth_application_drafts").select("id").eq("youth_user_id", user.id).eq("job_id", params.jobId).maybeSingle(),
      getSupabaseClient().from("youth_saved_jobs").select("id").eq("youth_user_id", user.id).eq("job_id", params.jobId).maybeSingle(),
    ]).then(([application, completion, draft, bookmark]) => {
      if (!active) return;
      if (application.error || completion.error || draft.error || bookmark.error) { setActionError("Kunde inte läsa din ansökningsstatus. Ladda om sidan för att försöka igen."); return; }
      setHasDraft(Boolean(draft.data));
      setWithdrawn(completion.data?.status === "withdrawn");
      setAlreadyApplied(Boolean(application.data) || completion.data?.status === "submitted");
      setNeedsCompletion(completion.data?.status === "needs_completion"); setSaved(Boolean(bookmark.data)); setLoadedJobId(params.jobId);
    });
    return () => { active = false; };
  }, [params.jobId, profile?.role, user]);
  useEffect(() => {
    const dialog = cvDialog.current;
    if (!dialog) return;
    if (showCvPrompt && !dialog.open) dialog.showModal();
    else if (!showCvPrompt && dialog.open) dialog.close();
  }, [showCvPrompt]);
  if (sessionLoading) return <main className={styles.page}><p role="status">Läser in ditt konto…</p></main>;
  if (!user) return <main className={styles.page}><section className={styles.panel}><h1>Logga in för att visa jobbet</h1><Link href="/login">Logga in</Link><p><Link href="/jobb">Se ett urval av lediga jobb</Link></p></section></main>;
  if (detailKey !== requestKey) return <main className={styles.page}><div className={styles.loading} role="status">Hämtar annonsen…</div></main>;
  if (error || !job) return <main className={styles.page}><section className={styles.panel}><h1>Jobbet kunde inte visas</h1><p>{error || "Annonsen hittades inte."}</p><Link href={back.href} className={styles.back}>{back.label}</Link></section></main>;
  const acceptsApplications = job.status === "active" && job.is_active !== false;
  const requirements = [ageRequirement(job), ...listItems(job.requirements)].filter((item): item is string => Boolean(item));
  const benefits = mergeBenefits(benefitItems(job.benefits)), address = getJobWorkplaces(job).map(workplaceLabel).join("; ");
  const image = job.image_url?.split(",")[0]?.trim();
  const toggleSaved = async () => {
    if (busy) return;
    setBusy(true); setActionError("");
    try { await setJobSaved(job.id, !saved); setSaved(!saved); }
    catch (reason) { setActionError(reason instanceof Error ? reason.message : "Kunde inte spara jobbet."); }
    finally { setBusy(false); }
  };
  const startApplication = async () => {
    if (busy || withdrawn || cvLoading || loadedJobId !== params.jobId) return;
    setBusy(true); setActionError("");
    try {
      if (!acceptsApplications) throw new Error("Den här annonsen tar inte emot nya ansökningar.");
      if (cvCompleted) { const application = await prepareApplication(job.id, aiKey === requestKey); setAlreadyApplied(application.status === "submitted"); setNeedsCompletion(application.status === "needs_completion"); }
      else { await saveApplicationDraft(job.id); setHasDraft(true); setShowCvPrompt(true); }
    } catch (reason) {
      const latestJob = await getJobById(job.id).catch(() => null); if (latestJob) setJob(latestJob);
      setActionError(reason instanceof Error ? reason.message : "Kunde inte påbörja ansökan.");
    } finally { setBusy(false); }
  };
  // Saved interest is not sent; never offer "Jag är intresserad" again as if nothing happened.
  const savedInterest = hasDraft && !alreadyApplied && !needsCompletion && acceptsApplications && !cvLoading ? savedInterestAction(cvCompleted) : null;
  const actionNote = withdrawn ? "Din ansökan är återkallad och skickas inte igen automatiskt." : savedInterest ? savedInterest.note : !cvCompleted && !alreadyApplied ? "Ditt intresse sparas tills CV:t är klart." : "Ansökan skickas direkt. Följ den under Ansökningar.";
  const action = withdrawn ? <Link href="/applications" className={styles.primary}>Ansökan återkallad</Link> : alreadyApplied ? <p className={styles.status}><UiIcon name="check"/>Ditt intresse är skickat</p> : needsCompletion ? <Link href="/applications" className={styles.primary}>Komplettera din ansökan <UiIcon name="arrow"/></Link> : savedInterest?.kind === "complete_cv" ? <Link href={`/youth/cv?job=${encodeURIComponent(job.id)}&title=${encodeURIComponent(job.title)}`} className={styles.primary}>{savedInterest.label} <UiIcon name="arrow"/></Link> : savedInterest ? <button type="button" className={styles.primary} disabled={busy || loadedJobId !== params.jobId} onClick={() => void startApplication()}>{busy ? "Skickar…" : savedInterest.label}</button> : acceptsApplications ? <button type="button" className={styles.primary} disabled={busy || cvLoading || loadedJobId !== params.jobId} onClick={() => void startApplication()}><UiIcon name="heart"/>{busy ? "Sparar…" : "Intresserad"}</button> : <p className={styles.status}>Nya ansökningar är stängda</p>;
  const facts = practicalFacts(job.practical_details ?? {}, localIsoDate());
  const fact = (label: string) => facts.find(item => item.label === label)?.value;
  const tiles = [
    { icon: "pin" as const, label: "Plats", value: jobCities(job) || "Meddelas av arbetsgivaren" },
    { icon: "activity" as const, label: "Tider", value: fact("Omfattning") || job.employment_type || "Enligt överenskommelse" },
    { icon: "briefcase" as const, label: "Lön", value: job.salary_per_hour || "Enligt överenskommelse" },
    { icon: "check" as const, label: "Start", value: fact("Start") || "Enligt överenskommelse" },
  ];
  const details = [
    { label: "Anställning", value: job.employment_type },
    { label: "Adress", value: address },
    ...facts.filter(item => item.label !== "Start" && item.label !== "Omfattning"),
    { label: "Kategori", value: job.category },
  ].filter(item => item.value);
  const saveButton = <button type="button" className={styles.secondary} disabled={busy || loadedJobId !== params.jobId} aria-pressed={saved} onClick={() => void toggleSaved()}><UiIcon name="bookmark" fill={saved ? "currentColor" : "none"}/>{saved ? "Sparat" : "Spara till senare"}</button>;
  return <main className={styles.page}>
    <Link href={back.href} className={styles.back}><UiIcon name="chevron-left" width="18" height="18"/>{back.label}</Link>
    <div className={styles.hero}>{image ? <Image src={image} alt="" fill sizes="(max-width: 720px) 100vw, 1060px" priority className={styles.heroImage}/> : <JobIllustration id={job.id}/>}{profile?.role === "youth" && <button type="button" className={styles.heroSave} disabled={busy || loadedJobId !== params.jobId} aria-label={saved ? "Ta bort sparat jobb" : "Spara jobbet"} aria-pressed={saved} onClick={() => void toggleSaved()}><UiIcon name="bookmark" fill={saved ? "currentColor" : "none"}/></button>}</div>
    <div className={styles.layout}><article className={styles.article}>
      <header className={styles.heading}><p>{job.company_name || "Arbetsgivare"}</p><h1>{job.title}</h1>{!acceptsApplications && <p className={styles.notice} role="status">{job.status === "closed" ? "Den här annonsen är stängd." : "Den här annonsen är tillfälligt pausad."}</p>}</header>
      <dl className={styles.tiles}>{tiles.map(tile => <div key={tile.label}><dt><UiIcon name={tile.icon} width="16" height="16"/>{tile.label}</dt><dd>{tile.value}</dd></div>)}</dl>
      <section className={styles.textSection}><h2>Om jobbet</h2><p>{job.description || "Ingen beskrivning angiven."}</p></section>
      {requirements.length > 0 && <section className={styles.card}><h2>Vi söker dig som</h2><ul>{requirements.map((item,index) => <li key={index}><UiIcon name="check"/><span>{item}</span></li>)}</ul></section>}
      {benefits.length > 0 && <section className={`${styles.card} ${styles.benefits}`}><h2>Det här får du</h2><ul>{benefits.map((item,index) => <li key={index}><UiIcon name="heart"/><span>{item}</span></li>)}</ul></section>}
      {details.length > 0 && <section className={styles.card}><h2>Mer om tjänsten</h2><dl className={styles.facts}>{details.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl></section>}
      {user && <JobCompanyCard key={job.id} jobId={job.id} fallbackName={job.company_name} />}
      {profile?.role === "youth" && (alreadyApplied || hasDraft || needsCompletion) && <WorkplacePreference key={`workplace:${job.id}`} job={job} youthId={user!.id}/>}
      {profile?.role === "youth" && <CandidateRecruitmentNotice key={`notice:${job.id}`} jobId={job.id} />}
      {profile?.role === "youth" && <div className={styles.report}><ReportDialog targetType="job" targetId={job.id} label="Anmäl annons" triggerClassName={styles.secondary}/></div>}
    </article>{profile?.role === "youth" && <aside className={styles.aside}><section className={styles.panel}>
      <div className={styles.desktopAction}>{action}{saveButton}</div>
      <p className={styles.actionNote}>{actionNote}</p>
      <div className={styles.share}><p>Ansökan delar ditt CV och praktiska uppgifter. <Link href={`/applications/preview?job=${encodeURIComponent(job.id)}`}>Förhandsvisa och välj vad du delar</Link></p>
      {cvCompleted && acceptsApplications && !alreadyApplied && !withdrawn && !needsCompletion && <ApplicationAiPreference checked={aiKey === requestKey} disabled={busy} onChange={checked => setAiKey(checked ? requestKey : "")} />}</div>
    </section></aside>}</div>
    {actionError && <p role="alert" className={styles.error}>{actionError}</p>}
    {profile?.role === "youth" && <footer className={styles.mobileAction}>{action}<button type="button" className={styles.mobileSave} disabled={busy || loadedJobId !== params.jobId} aria-label={saved ? "Ta bort sparat jobb" : "Spara jobbet"} aria-pressed={saved} onClick={() => void toggleSaved()}><UiIcon name="bookmark" fill={saved ? "currentColor" : "none"}/></button></footer>}
    <dialog ref={cvDialog} className={styles.modal} onCancel={() => setShowCvPrompt(false)} aria-labelledby="detail-cv-title"><section className={styles.panel}><span className={styles.modalIcon}><UiIcon name="briefcase"/></span><h2 id="detail-cv-title">Ditt intresse är sparat</h2><p>Gör klart ditt CV så kan du gå vidare med ansökan.</p><Link className={styles.primary} href={`/youth/cv?job=${encodeURIComponent(job.id)}&title=${encodeURIComponent(job.title)}`}>Fortsätt med CV:t <UiIcon name="arrow"/></Link><button type="button" className={styles.secondary} onClick={() => setShowCvPrompt(false)}>Tillbaka till annonsen</button></section></dialog>
  </main>;
}
