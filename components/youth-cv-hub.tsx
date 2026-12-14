"use client";

import { readPrivateCvWork, writePrivateCvWork } from "@/lib/private-cv-work-storage";
import {AccountCvDraftPanel} from "./account-cv-draft-panel";
import {type AccountCvDraft,type CvFormDraft} from "@/lib/account-cv-draft";
import { applicationCountLabel } from "@/lib/product-copy";

import { ProfileStepComplete } from "./profile-journey";
import { profileStepUrl } from "@/lib/profile-journey";
import { CvInterview } from "./cv-interview";
import { cvInterviewAnswerLimit, readCvTextInterview, type CvTextInterview } from "@/lib/cv-text-interview";
import { VOICE_CV_ENABLED } from "@/lib/feature-flags";

import { voiceCvStorageKey } from "@/lib/voice-cv-storage";

import Link from "next/link";
import { UiIcon } from "./ui-icon";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "@/hooks/use-session";
import { getYouthProfile } from "@/lib/onboarding";
import { openYouthDocument } from "@/lib/open-youth-document";
import { CvFeedback } from "./cv-feedback";
import { createCvSave, ownedCvHeaders, uploadOwnedCvPdf, verifyOwnedCvUpload, CvWorkflowError, CvSaveUnconfirmed, CvUploadUnconfirmed } from "@/lib/cv-save-workflow";
import { createEmptyStructuredCv, renderStructuredCv, structuredCvFromForm, type StructuredCvData } from "@/lib/structured-cv";
import { type ApplicationDraftSubmissionResult } from "@/lib/youth-job-flow";
import type { YouthDocument, YouthProfile } from "@/lib/types";
import { useVerifiedExperience } from "@/hooks/use-verified-experience";
import { withVerifiedExperience } from "@/lib/recruitment-types";
import { cvCreationMethod, isFreeTextCv, type CvCreationMethod } from "@/lib/cv-method";
import styles from "./cv-method.module.css";
import { CvFactReview } from "./cv-fact-review";
import { cvReviewSnapshot, hasApprovedCv } from "@/lib/cv-fact-review";

type FormStep = "about" | "education" | "experience" | "skills" | "languages" | "merits";
type Step = "start" | "pdf" | "review" | "preview" | "free" | FormStep;
const FREE_CV_LIMIT = 12_000;
type Draft = CvFormDraft;
const EMPTY: Draft = { about: "", school: "", program: "", graduation: "", experience: "", noExperience: false, skills: "", languages: "", merits: "", linkedin: "", portfolio: "", otherLink: "" };
const STEPS: FormStep[] = ["about", "education", "experience", "skills", "languages", "merits"];
const LABELS: Record<FormStep, string> = { about: "Kort om mig", education: "Utbildning", experience: "Erfarenhet", skills: "Kompetenser", languages: "Språk", merits: "Meriter & länkar" };
const YEARS = Array.from({ length: 16 }, (_, i) => String(new Date().getFullYear() + 10 - i));
const SKILLS = ["Service", "Samarbete", "Canva", "Excel", "Sociala medier", "Kassasystem", "Matlagning", "Barnpassning"];
const LANGUAGES = ["Svenska", "Engelska", "Arabiska", "Spanska", "Finska", "Somaliska"];
const append = (value: string, item: string) => value.split(",").map((part) => part.trim()).includes(item) ? value : [value.trim(), item].filter(Boolean).join(", ");

function completedCvMessage(result: ApplicationDraftSubmissionResult, fallback: string) {
  const parts = [fallback];
  if (result.sent === 1) parts.push("Din sparade ansökan har skickats.");
  if (result.sent > 1) parts.push(`${result.sent} sparade ansökningar har skickats.`);
  if (result.unavailable === 1) parts.push("En annons tar inte längre emot ansökningar.");
  if (result.unavailable > 1) parts.push(`${result.unavailable} annonser tar inte längre emot ansökningar.`);
  if (result.pending > 0) parts.push(`${applicationCountLabel(result.pending)} kan kompletteras. Öppna Dina ansökningar för att svara eller skicka med uppgift saknas.`);
  return parts.join(" ");
}

function buildSource(draft: Draft, name: string, city: string) {
  return structuredCvFromForm({
    full_name: name, city, linkedin: draft.linkedin, portfolio: draft.portfolio,
    profile_details: draft.about, strengths: draft.about,
    work_experience: draft.noExperience ? "" : draft.experience,
    skills_text: draft.skills, languages: draft.languages, certificates: draft.merits,
    educations: draft.school || draft.program || draft.graduation ? [{ school: draft.school, degree: draft.program, end_date: draft.graduation }] : [],
    other_entries: draft.otherLink.trim() ? [{ title: "Länk", type: "link", value: draft.otherLink }] : [],
  });
}

function draftFromProfile(profile: YouthProfile): Draft {
  const cv = profile.cv_structured;
  if (cv) return {
    ...EMPTY,
    about: cv.profile.summary ?? cv.profile.sourceNotes.join(" "),
    school: cv.education[0]?.school ?? "",
    program: cv.education[0]?.program ?? "",
    graduation: cv.education[0]?.expectedGraduation ?? cv.education[0]?.endDate ?? "",
    experience: cv.workExperience.map((item) => [item.role, item.employer, item.startDate, item.endDate, item.duration, ...item.responsibilities].filter(Boolean).join(" – ")).join("\n"),
    skills: cv.skills.map((item) => item.name).join(", "),
    languages: cv.languages.map((item) => [item.name, item.level].filter(Boolean).join(" – ")).join(", "),
    merits: cv.certifications.map((item) => item.name).filter(Boolean).join(", "),
    linkedin: cv.personalInfo.linkedin ?? "",
    portfolio: cv.personalInfo.portfolio ?? "",
    otherLink: cv.otherExperience.find((item) => item.type === "link")?.details[0] ?? "",
  };
  return {
    ...EMPTY,
    about: (profile.strengths ?? []).join(", "),
    school: (profile.education ?? []).join("\n"),
    experience: (profile.work_experience ?? []).join("\n"),
    skills: (profile.strengths ?? []).join(", "),
    languages: (profile.languages ?? []).join(", "),
    merits: [profile.certificates, profile.extracurriculars].filter(Boolean).join("\n"),
  };
}

function Chips({ values, selected, onPick, label }: { values: string[]; selected: string; onPick: (value: string) => void; label: string }) {
  const selectedValues = selected.split(",").map((item) => item.trim());
  return <div className="cv-hub-chips" role="group" aria-label={label}>{values.map((value) => <button key={value} type="button" className={selectedValues.includes(value) ? "is-selected" : ""} onClick={() => onPick(value)} aria-pressed={selectedValues.includes(value)}>{value}</button>)}</div>;
}

function sectionSummary(item: FormStep, draft: Draft) {
  if (item === "about") return draft.about || "Inte ifyllt ännu";
  if (item === "education") return [draft.school, draft.program, draft.graduation].filter(Boolean).join(" · ") || "Inte ifyllt ännu";
  if (item === "experience") return draft.noExperience ? "Ingen erfarenhet ännu" : draft.experience || "Inte ifyllt ännu";
  if (item === "skills") return draft.skills || "Inte ifyllt ännu";
  if (item === "languages") return draft.languages || "Inte ifyllt ännu";
  return [draft.merits, draft.linkedin, draft.portfolio, draft.otherLink].filter(Boolean).join(" · ") || "Inte ifyllt ännu";
}

export function YouthCvHub(props: { initialCreate?: boolean }) {
  const { user } = useSession();
  return <YouthCvHubContent key={user?.id ?? "signed-out"} {...props} />;
}

function YouthCvHubContent({ initialCreate = false }: { initialCreate?: boolean }) {
  const router = useRouter();
  const query = useSearchParams();
  const { user, profile, loading } = useSession();
  const verified = useVerifiedExperience(user?.id);
  const jobId = query.get("job");
  const title = query.get("title");
  const inJourney = query.get("return") === "build" && !jobId;
  const entry = inJourney ? query.get("method") : null;
  const isInterview = entry === "chat";
  const firstCv = isInterview || entry === "form" || entry === "upload" || entry === "free";
  const choicesPath = entry === "upload" ? "/profile/build" : "/profile/build?mode=create";
  const [completed,setCompleted] = useState(false);
  const alive=useRef(false),lock=useRef(false),request=useRef<AbortController|null>(null);
  const saveTask=useRef<ReturnType<typeof createCvSave>|null>(null);
  const fileCandidate=useRef<YouthDocument|null>(null),originalUploaded=useRef<YouthDocument|null>(null);
  const [recovery,setRecovery]=useState<"save"|"upload"|"file"|null>(null);
  useEffect(()=>{alive.current=true;return()=>{alive.current=false;request.current?.abort();};},[]);
  const returnPath = jobId && /^[0-9a-f-]{36}$/i.test(jobId) ? `/jobb/${jobId}` : inJourney ? "/profile/build" : "/profile?tab=work";
  const [method, setMethod] = useState<CvCreationMethod>("manual");
  const [step, setStep] = useState<Step>(initialCreate ? "about" : "start");
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [interviewHistory, setInterviewHistory] = useState<CvTextInterview | null>(null);
  const [interviewInput, setInterviewInput] = useState("");
  const [freeText, setFreeText] = useState("");
  const [freeApproved, setFreeApproved] = useState(false);
  const [previousStructured, setPreviousStructured] = useState<StructuredCvData | null>(null);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [ready, setReady] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [draftStorageUnavailable, setDraftStorageUnavailable] = useState(false);
  const [uploaded, setUploaded] = useState<YouthDocument | null>(null);
  const [generated, setGenerated] = useState<{ text: string; structured: StructuredCvData } | null>(null);
  const [approvedSnapshot, setApprovedSnapshot] = useState<string | null>(null);
  const factsApproved = generated ? hasApprovedCv(approvedSnapshot, generated.text, generated.structured) : false;
  const [returnToReview, setReturnToReview] = useState(false);
  const [editedSections, setEditedSections] = useState<FormStep[]>([]);
  const [supportsStructuredCv, setSupportsStructuredCv] = useState(false);
  const [supportsCvExtras, setSupportsCvExtras] = useState(false);
  const key = `employo-cv-hub-draft:${user?.id ?? "anonymous"}`;
  const index = STEPS.indexOf(step as FormStep);
  const source = useMemo(() => buildSource(draft, name, city), [draft, name, city]);
  const update = (field: keyof Draft, value: string | boolean) => {if(!lock.current&&!recovery)setDraft((current) => ({ ...current, [field]: value, ...(isInterview && field === "experience" ? { noExperience: false } : {}) }));};

  useEffect(() => {
    if (!loading && !user) router.replace("/login");
    if (!loading && profile?.role && profile.role !== "youth") router.replace("/profile");
  }, [loading, profile?.role, router, user]);
  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    setReady(false);
    setCompleted(false);
    setFreeApproved(false);
    void (async () => {
      try {
        const youth = await getYouthProfile(user.id);
        if (!active) return;
        setName(youth?.full_name ?? ""); setCity(youth?.city ?? "");
        setSupportsStructuredCv(Object.prototype.hasOwnProperty.call(youth ?? {}, "cv_structured"));
        setSupportsCvExtras(Object.prototype.hasOwnProperty.call(youth ?? {}, "certificates") && Object.prototype.hasOwnProperty.call(youth ?? {}, "extracurriculars"));
        const docs = Array.isArray(youth?.documents) ? youth.documents : [];
        originalUploaded.current=docs.find((doc)=>doc.type==="cv")??null;setUploaded(originalUploaded.current);
        const saved = readPrivateCvWork<{ method?: unknown; step?: Step; draft?: Partial<Draft>; returnToReview?: boolean; editedSections?: FormStep[]; interviewHistory?: unknown; interviewInput?: string; entry?: string; freeText?: string }>(localStorage, key);
        const existingCv = youth?.cv_structured ?? null;
        const isFreeCv = isFreeTextCv(youth?.cv_text, existingCv);
        setPreviousStructured(existingCv);
        setFreeText(typeof saved?.freeText === "string" ? saved.freeText : isFreeCv ? youth?.cv_text ?? "" : "");
        if (firstCv) {
          setMethod(entry === "chat" || entry === "form" ? "ai" : "manual");
          const resumedDraft = saved?.draft ? { ...EMPTY, ...saved.draft } : youth ? draftFromProfile(youth) : EMPTY;
          setDraft(isInterview && resumedDraft.noExperience ? { ...resumedDraft, experience: "" } : resumedDraft);
          setInterviewHistory(readCvTextInterview(saved?.interviewHistory));
          setInterviewInput(typeof saved?.interviewInput === "string" ? saved.interviewInput.slice(0, cvInterviewAnswerLimit) : "");
          const resumeForm = entry === "form" && saved?.entry === "form" && STEPS.includes(saved.step as FormStep);
          setStep(entry === "upload" ? "pdf" : entry === "free" ? "free" : resumeForm ? saved.step as FormStep : "about");
          setReturnToReview(false);
        } else if (query.get("edit") === "1" && isFreeCv) {
          setMethod("manual");
          setStep("free");
        } else if (query.get("edit") === "1" && (youth?.cv_structured || youth?.cv_text)) {
          const existingDraft = draftFromProfile(youth);
          const existingStructured = youth.cv_structured ?? buildSource(existingDraft, youth.full_name ?? "", youth.city ?? "");
          setDraft(existingDraft);
          setGenerated({ text: youth.cv_text || renderStructuredCv(existingStructured), structured: existingStructured });
          setStep("preview");
        } else if (VOICE_CV_ENABLED && query.get("voice") === "finalize") {
          const voice = sessionStorage.getItem(voiceCvStorageKey("employo-voice-cv-structured", user?.id));
          if (voice) {
            const cv = JSON.parse(voice) as StructuredCvData;
            setDraft({ ...EMPTY, about: cv.profile.summary ?? cv.profile.sourceNotes.join(" "), skills: cv.skills.map((item) => item.name).join(", "), languages: cv.languages.map((item) => item.name).join(", "), merits: cv.certifications.map((item) => item.name).filter(Boolean).join(", "), experience: cv.workExperience.flatMap((item) => item.sourceNotes).join("\n"), school: cv.education[0]?.school ?? "", program: cv.education[0]?.program ?? "", graduation: cv.education[0]?.expectedGraduation ?? cv.education[0]?.endDate ?? "" });
            setStep("merits");
          }
        } else if (saved) {
          const parsed = saved;
          setMethod(cvCreationMethod(parsed.method));
          if (parsed.draft) setDraft({ ...EMPTY, ...parsed.draft });
          if (parsed.step && STEPS.includes(parsed.step as FormStep)) setStep(parsed.step);
          setReturnToReview(Boolean(parsed.returnToReview));
          setEditedSections(parsed.editedSections ?? []);
        } else if (youth) {
          setDraft(draftFromProfile(youth));
        }
      } catch { if (active) setError("Kunde inte läsa ditt sparade utkast."); }
      finally { if (active) setReady(true); }
    })();
    return () => { active = false; };
  }, [entry, firstCv, isInterview, key, query, user?.id]);
  useEffect(() => {
    if (ready && user && !["start", "pdf", "preview"].includes(step)) {
      try { writePrivateCvWork(localStorage, key, { method, step, draft, returnToReview, editedSections, ...(entry ? { entry } : {}), ...(freeText ? { freeText } : {}), ...(interviewHistory ? { interviewHistory } : {}), ...(interviewInput ? { interviewInput } : {}) }); setDraftStorageUnavailable(false); }
      catch { setDraftStorageUnavailable(true); }
    }
  }, [draft, editedSections, entry, freeText, interviewHistory, interviewInput, key, method, ready, returnToReview, step, user]);

  useEffect(() => {
    if (ready) window.scrollTo({ top: 0, behavior: "instant" });
  }, [ready, step]);

  const generate = async () => {
    if (method !== "ai" || generating || saving || recovery || lock.current || !alive.current || !user?.id) return;
    lock.current=true;const controller=new AbortController();request.current=controller;const deadline=setTimeout(()=>controller.abort(new DOMException("CV generation timed out","TimeoutError")),70_000);
    setError(""); setGenerating(true);
    setApprovedSnapshot(null);
    try {
      const headers=await ownedCvHeaders(user.id,controller.signal);
      if(!alive.current||controller.signal.aborted)return;
      const response = await fetch("/api/youth/cv/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headers },
        signal:controller.signal,
        body: JSON.stringify({ structured: source, profile_details: draft.about, work_experience: draft.noExperience ? "" : draft.experience, skills_text: draft.skills, languages: draft.languages, certificates: draft.merits, linkedin: draft.linkedin, portfolio: draft.portfolio }),
      });
      const result = await response.json() as { cv?: string; structured?: StructuredCvData; error?: string };
      if(!alive.current||controller.signal.aborted)return;
      if (!response.ok || !result.cv || !result.structured) throw new Error(result.error ?? "Kunde inte skriva CV:t just nu.");
      setGenerated({ text: result.cv, structured: result.structured });
      setReturnToReview(false);
      setStep("preview");
    } catch { if(alive.current)setError("Kunde inte skapa CV:t. Dina svar är kvar."); }
    finally { clearTimeout(deadline);lock.current=false;if(request.current===controller)request.current=null;if(alive.current)setGenerating(false); }
  };
  const advance = (skip = false) => {
    if(lock.current||recovery)return;
    setError("");
    setApprovedSnapshot(null);
    if (!skip && step === "about" && !draft.about.trim()) { setError("Skriv några ord om dig själv, eller hoppa över och fyll i senare."); return; }
    if (returnToReview) {
      const field = step as FormStep;
      setEditedSections((current) => current.includes(field) ? current : [...current, field]);
      const previous = generated?.structured;
      const patch = {
        about: { profile: source.profile },
        education: { education: source.education },
        experience: { workExperience: source.workExperience },
        skills: { skills: source.skills },
        languages: { languages: source.languages },
        merits: {
          certifications: source.certifications,
          personalInfo: { ...previous?.personalInfo, linkedin: source.personalInfo.linkedin, portfolio: source.personalInfo.portfolio },
          otherExperience: [...(previous?.otherExperience ?? []).filter(entry => entry.type !== "link"), ...source.otherExperience],
        },
      }[field];
      const structured = previous ? { ...previous, ...patch } : source;
      if (previous && structured.cvOmitted) {
        const omitted = { ...structured.cvOmitted };
        for (const section of Object.keys(patch) as (keyof typeof omitted)[]) delete omitted[section];
        structured.cvOmitted = omitted;
      }
      delete structured.textBasis;
      setGenerated({ text: renderStructuredCv(structured), structured });
      setStep("preview");
      setReturnToReview(false);
      return;
    }
    if (step === "merits") { if (canUseAi) void generate(); else prepareManualPreview(); return; }
    setStep(STEPS[index + 1]);
  };
  const prepareManualPreview = () => {
    if(lock.current||recovery)return;
    setApprovedSnapshot(null);
    setGenerated({ text: renderStructuredCv(source), structured: source });
    setReturnToReview(false);
    setStep("preview");
  };
  const canUseAi = method === "ai";
  const complete = async (task:ReturnType<typeof createCvSave>,signal:AbortSignal) => {
    const result=await task.read(signal);
    if(!alive.current||signal.aborted)return;
    if(!result.confirmed){saveTask.current=null;setMessage("");setRecovery(fileCandidate.current?"file":null);throw new CvWorkflowError("Det sparade CV:t motsvarar inte ditt utkast. Granska det innan du väljer att spara igen.");}
    const applications=await task.submitDrafts(signal).catch(()=>null);
    if(!alive.current||signal.aborted)return;
    if(VOICE_CV_ENABLED&&query.get("voice")==="finalize")for(const base of ["employo-voice-cv-answers","employo-voice-cv-structured","employo-voice-cv-conversation","employo-voice-cv-draft"])try{sessionStorage.removeItem(voiceCvStorageKey(base,user?.id));}catch{}
    try{localStorage.removeItem(key);}catch{}
    setMessage(applications?completedCvMessage(applications,"Ditt CV är sparat och klart."):"Ditt CV är sparat. Status för dina väntande ansökningar kunde inte bekräftas. Kontrollera Dina ansökningar.");
    setCompleted(true);setRecovery(null);
  };
  const run = async (action:(signal:AbortSignal)=>Promise<void>) => {
    if(lock.current||!alive.current)return;
    lock.current=true;setSaving(true);setError("");setMessage("");const controller=new AbortController();request.current=controller;
    try{await action(controller.signal);}
    catch(reason){if(alive.current&&!controller.signal.aborted){if(reason instanceof CvSaveUnconfirmed)setRecovery("save");if(reason instanceof CvUploadUnconfirmed){fileCandidate.current=reason.document;setRecovery("upload");}setError(reason instanceof CvWorkflowError?reason.message:"CV:t kunde inte bekräftas. Dina uppgifter finns kvar här.");}}
    finally{lock.current=false;if(request.current===controller)request.current=null;if(alive.current)setSaving(false);}
  };
  const persist = async (task:ReturnType<typeof createCvSave>,signal:AbortSignal) => {
    saveTask.current=task;await task.save(signal);
    if(!alive.current||signal.aborted)return;
    setRecovery("save");setMessage("CV:t är sparat. Kontrollerar de sparade uppgifterna…");await complete(task,signal);
  };
  const finish = () => void run(async signal=>{
    if(!user?.id||!generated||recovery)return;
    if(!factsApproved)throw new CvWorkflowError("Granska och godkänn CV-texten och profilfakta innan du sparar.");
    if(!supportsStructuredCv||!supportsCvExtras)throw new CvWorkflowError("Profilen saknar stöd för samordnade CV-fakta. Din text finns kvar.");
    await persist(createCvSave(user.id,{kind:"reviewed",text:generated.text,structured:generated.structured,approval:approvedSnapshot}),signal);
  });
  const finishFree = () => void run(async signal => {
    const text = freeText;
    if (!user?.id || !freeApproved || !text.trim() || text.length > FREE_CV_LIMIT || recovery) return;
    const structured = { ...createEmptyStructuredCv(), textBasis: text };
    await persist(createCvSave(user.id, {
      kind: "reviewed", text, structured, approval: cvReviewSnapshot(text, structured),
      previousStructured, keepRecruitmentProfile: true,
    }), signal);
  });
  const uploadFile = (file: File | undefined | null) => {
    if(!file||!user?.id||recovery||lock.current)return;
    if(file.type && file.type !== "application/pdf")return;
    void run(async signal=>{
      const document=await uploadOwnedCvPdf(user.id,file,signal);
      if(!alive.current||signal.aborted)return;
      fileCandidate.current=document;setUploaded(document);setRecovery("file");
      await persist(createCvSave(user.id,{kind:"uploaded",document}),signal);
    });
  };
  const upload = (event:React.ChangeEvent<HTMLInputElement>) => {
    const field=event.currentTarget,file=field.files?.[0];field.value="";
    uploadFile(file);
  };
  const [dragOver, setDragOver] = useState(false);
  const dropDisabled = saving || !!recovery;
  const dropHandlers = {
    onDragEnter: (e: React.DragEvent) => { if (dropDisabled) return; e.preventDefault(); setDragOver(true); },
    onDragOver: (e: React.DragEvent) => { if (dropDisabled) return; e.preventDefault(); if (!dragOver) setDragOver(true); },
    onDragLeave: (e: React.DragEvent) => { if (e.currentTarget.contains(e.relatedTarget as Node)) return; setDragOver(false); },
    onDrop: (e: React.DragEvent) => { if (dropDisabled) return; e.preventDefault(); setDragOver(false); uploadFile(e.dataTransfer.files?.[0]); },
  };
  const recover = () => void run(async signal=>{
    if(recovery==="save"&&saveTask.current)await complete(saveTask.current,signal);
    else if(recovery==="upload"&&fileCandidate.current&&user?.id){await verifyOwnedCvUpload(user.id,fileCandidate.current,signal);if(alive.current&&!signal.aborted){setUploaded(fileCandidate.current);setRecovery("file");setMessage("PDF-filen finns uppladdad. Välj Spara uppladdad PDF för att använda den som ditt CV.");}}
    else if(recovery==="file"&&fileCandidate.current&&user?.id)await persist(createCvSave(user.id,{kind:"uploaded",document:fileCandidate.current}),signal);
  });
  const recoveryNotice = recovery&&<section className="cv-hub-status" aria-label="Kontrollera CV-sparning"><p>{recovery==="save"?"Kontrollera det sparade resultatet innan du skickar igen. Dina uppgifter finns kvar här.":"Fortsätt med samma PDF utan en ny uppladdning."}</p><button className="secondary-btn" type="button" disabled={saving} onClick={recover}>{recovery==="save"?"Kontrollera sparningen":recovery==="upload"?"Kontrollera uppladdningen":"Spara uppladdad PDF"}</button>{recovery!=="save"&&<button className="secondary-btn" type="button" disabled={saving} onClick={()=>{if(lock.current)return;fileCandidate.current=null;saveTask.current=null;setUploaded(originalUploaded.current);setRecovery(null);setMessage("");setError("");}}>Välj PDF igen</button>}</section>;
  const previewPdf = () => {
    if(!user?.id||!uploaded||lock.current||!alive.current)return;
    void run(signal=>openYouthDocument({subjectId:user.id,path:uploaded.url,signal,openWindow:()=>window.open("about:blank","_blank")}).catch(reason=>{throw new CvWorkflowError(reason instanceof Error&&reason.message.startsWith("Tillåt ett nytt fönster")?reason.message:"PDF:en kunde inte öppnas. Kontrollera din anslutning och försök igen.");}));
  };
  const accountDraftSnapshot:AccountCvDraft={version:1,method,step:step === "free" ? "start" : step,draft,returnToReview,editedSections,generated,reviewSource:""};
  const accountDraftPanel=user?.id&&ready&&step!=="free"&&entry!=="upload"&&!isInterview&&<AccountCvDraftPanel key="account-cv-draft" userId={user.id} snapshot={accountDraftSnapshot} disabled={generating||saving||!!recovery} completed={completed} onRestore={value=>{
    if(lock.current||recovery)return;
    setDraft(value.draft);setMethod(entry === "form" ? "ai" : value.method);setStep(entry === "form" && ["start", "pdf"].includes(value.step) ? "about" : value.step);setReturnToReview(value.returnToReview);setEditedSections(value.editedSections as FormStep[]);setGenerated(value.generated);setApprovedSnapshot(null);setError("");setMessage("");
  }}/>;
  const jobNote = jobId ? <aside className="cv-hub-job">CV:t behövs för: <strong>{title || "det valda jobbet"}</strong><Link href={returnPath}>Tillbaka till jobbet</Link></aside> : null;

  if (loading || !ready) return <main className="mobile-shell cv-hub"><p>Laddar ditt CV...</p>{accountDraftPanel}</main>;
  if (completed && firstCv) return <main className={`mobile-shell cv-hub ${styles.completionPage}`}>
    <section className={styles.profileNext} aria-labelledby="profile-next-title">
      <span className={styles.completionIcon}><UiIcon name="check" width="28" height="28" /></span>
      <p className={styles.completionStatus} role="status">{message}</p>
      <h1 id="profile-next-title">Komplettera din jobbprofil</h1>
      <p className={styles.completionDescription}>Lägg till vilka jobb du söker och när du kan börja jobba. Du kan fylla i resten senare.</p>
      <div className={styles.completionActions}>
        <Link className="cta-btn" href={profileStepUrl("preferences")}>Ja, svara på frågor<UiIcon name="arrow" width="18" height="18" /></Link>
        <Link className={styles.completionLater} href="/profile?tab=work">Jag gör det senare</Link>
      </div>
    </section>
  </main>;
  if (completed) return <main className="mobile-shell cv-hub"><h1>Ditt CV är sparat</h1><p role="status" className="cv-hub-success">{message}</p>{inJourney ? <ProfileStepComplete step="cv"/> : <div className="mnw-profile-buttons"><Link className="cta-btn" href={returnPath}>{jobId?"Tillbaka till jobbet":"Till min jobbprofil"}</Link><Link className="secondary-btn" href="/applications">Dina ansökningar</Link></div>}{accountDraftPanel}</main>;
  if (step === "start") return <main className="mobile-shell cv-hub">
    
    {/* In the profile journey the step menu leads back; a back link appears once a CV method is chosen. */}
    {!inJourney && <Link href={returnPath} className="cv-hub-back">← Tillbaka</Link>}{jobNote}
    <h1>Skapa ditt CV</h1>
    <div className={`cv-hub-options ${styles.options}`}>
      <button className="cv-hub-option" onClick={() => { setMethod("manual"); setStep("about"); }}><span className="cv-hub-option-icon"><UiIcon name="edit" width="25" height="25" /></span><strong>Skriv själv</strong><small>Fyll i dina uppgifter och granska ditt CV utan AI.</small></button>
      <button className="cv-hub-option" onClick={() => { setMethod("ai"); setStep("about"); }}><span className="cv-hub-option-icon"><UiIcon name="chat" width="25" height="25" /></span><strong>Ta hjälp av AI</strong><small>Fyll i samma uppgifter och få ett textförslag att granska.</small></button>
      <button className="cv-hub-option" onClick={() => setStep("pdf")}><span className="cv-hub-option-icon"><UiIcon name="upload" width="25" height="25" /></span><strong>Ladda upp ett CV</strong><small>Har du redan ett CV? PDF, max 5 MB.</small></button>
      {VOICE_CV_ENABLED && <Link className="cv-hub-option" href={`/voice-cv${jobId ? `?job=${encodeURIComponent(jobId)}${title ? `&title=${encodeURIComponent(title)}` : ""}` : ""}`}><span className="cv-hub-option-icon"><UiIcon name="microphone" width="25" height="25" /></span><strong>Prata fram ditt CV <em>Valfritt</em></strong><small>Svara muntligt på frågor.</small></Link>}
    </div>{error && <p role="alert" className="cv-hub-error">{error}</p>}
  {accountDraftPanel}</main>;
  if (step === "pdf") return <main className="mobile-shell cv-hub">
    
    {entry === "upload"
      ? !saving && !recovery && <Link className="cv-hub-back" href={choicesPath}>← Tillbaka</Link>
      : <button className="cv-hub-back" disabled={saving || !!recovery} onClick={() => {if(!lock.current&&!recovery)setStep("start");}}>← Tillbaka till valen</button>}{jobNote}
    <h1>{entry === "upload" ? "Ladda upp eget CV" : "Har du redan ett CV?"}</h1><p className="cv-hub-lead">Välj en PDF på högst 5 MB. Innehållet i filen, även eventuella kontaktuppgifter, blir synligt när du delar CV:t i en ansökan.</p>
    <div className={`cv-hub-dropzone${dragOver ? " cv-hub-dropzone-active" : ""}${dropDisabled ? " cv-hub-dropzone-disabled" : ""}`} aria-hidden="true" {...dropHandlers}>
      <span className="cv-hub-dropzone-icon"><UiIcon name="upload" width="28" height="28" /></span>
      <strong>Dra hit din PDF</strong>
      <small>eller använd knappen nedan · max 5 MB</small>
    </div>
    <label className="cv-hub-upload"><input type="file" accept="application/pdf,.pdf" onChange={(event) => void upload(event)} disabled={saving || !!recovery} />{saving ? "Laddar upp..." : "Välj PDF"}</label>
    {uploaded && <section className="cv-hub-status"><strong>PDF-fil</strong><p>{uploaded.name}</p><button disabled={saving} onClick={previewPdf}>Förhandsvisa PDF</button></section>}
    {uploaded && user && !saving && !recovery && <CvFeedback key={`${user.id}:${uploaded.url}`} ownerId={user.id} />}
    {recoveryNotice}{message && <p role="status" className="cv-hub-success">{message} <Link href="/applications">Dina ansökningar →</Link></p>}{error && <p role="alert" className="cv-hub-error">{error}</p>}
  {accountDraftPanel}</main>;
  if (step === "free") return <main className="mobile-shell cv-hub">
    {!saving && !recovery && <Link className="cv-hub-back" href={firstCv ? choicesPath : returnPath}>← Tillbaka</Link>}
    <h1>Skriv ditt CV</h1>
    <div className={styles.freeEditor}>
      <section className={styles.freeWriting}>
        <label htmlFor="free-cv-text">Din CV-text</label>
        <textarea id="free-cv-text" className={`cv-hub-preview ${styles.freePage}`} rows={16} maxLength={FREE_CV_LIMIT} value={freeText}
          placeholder={"Namn\n\nKort om mig\n\nErfarenhet\n\nUtbildning"}
          disabled={saving || !!recovery} onChange={event => { setFreeText(event.target.value); setFreeApproved(false); }} />
      </section>
      <aside className={styles.freeAside}>
        <div className={styles.freeActions}>
          <label className={styles.freeApproval}><input type="checkbox" checked={freeApproved} disabled={!freeText.trim() || saving || !!recovery}
            onChange={event => setFreeApproved(event.target.checked)} /> Jag har granskat mitt CV och godkänner att det sparas och används som underlag vid ansökan och matchning.</label>
          <button type="button" className="cta-btn" disabled={!freeApproved || !freeText.trim() || saving || !!recovery} onClick={finishFree}>{saving ? "Sparar…" : "Spara mitt CV"}</button>
        </div>
        <div className={styles.checklist}>
          <h2>Checklista</h2>
          <ul><li>Namn och en kort presentation</li><li>Jobb, praktik, förening eller annat du har gjort</li><li>Skola och utbildning</li><li>Kunskaper, språk och eventuella intyg</li></ul>
          <p>Undvik personnummer och bostadsadress. Den du söker jobb hos kan läsa texten du delar.</p>
        </div>
      </aside>
    </div>
    {draftStorageUnavailable && <p role="status">Utkastet kunde inte sparas på den här enheten.</p>}
    {recoveryNotice}
    {error && <p role="alert" className="cv-hub-error">{error}</p>}
  </main>;

  if (isInterview && step !== "preview") return <main className="mobile-shell cv-hub">
    {!generating && <Link className="cv-hub-back" href={choicesPath}>← Tillbaka till valen</Link>}
    <h1>Skapa CV med AI-chatt</h1>
    {user && <CvInterview owner={user.id} draft={draft} history={interviewHistory} input={interviewInput} onInput={setInterviewInput} onUpdate={(nextDraft, nextHistory) => { setDraft(nextDraft); setInterviewHistory(nextHistory); }} onGenerate={() => void generate()} busy={generating} />}
    {error && <p role="alert" className="cv-hub-error">{error}</p>}
    {draftStorageUnavailable && <p role="status">Utkastet kunde inte sparas på den här enheten.</p>}
    <p className={styles.note}>Dina skickade svar används av AI för att ställa nästa fråga och skriva ditt CV. Dela inga känsliga uppgifter. <Link href="/privacy#ai-cv">Så används dina uppgifter</Link>.</p>
  </main>;

  const methodChoice = <fieldset className={styles.method} disabled={generating || saving || !!recovery}><legend>Så skapar du ditt CV</legend>{([{value:"manual",label:"Skriv själv"},{value:"ai",label:"Med AI-hjälp"}] as const).map(item => <label key={item.value}><input type="radio" name="cv-method" checked={method === item.value} onChange={() => { if(lock.current||recovery)return;setMethod(item.value); setApprovedSnapshot(null); }} />{item.label}</label>)}</fieldset>;

  if (step === "review") return <main className="mobile-shell cv-hub cv-hub-review-page">
    
    <Link href={returnPath} className="cv-hub-back">← Tillbaka till profilen</Link>{jobNote}
    {methodChoice}<p className="cv-hub-eyebrow">Redigera CV</p><h1>Gör dina ändringar i lugn och ro</h1>
    <p className="cv-hub-lead">Välj en del i taget. Dina ändringar sparas här medan du arbetar och syns när du förhandsvisar CV:t.</p>
    <section className="cv-hub-saved-banner" aria-live="polite">
      <strong>{editedSections.length ? "Ändringar sparade" : "Ditt redigeringsutkast"}</strong>
      <span>{editedSections.length ? `${editedSections.length} ${editedSections.length === 1 ? "del är" : "delar är"} sparad${editedSections.length === 1 ? "" : "e"}.` : "Välj en del för att börja redigera."}</span>
    </section>
    <div className="cv-hub-review-list">
      {STEPS.map((item) => <button className="cv-hub-review-card" key={item} type="button" disabled={saving || generating || !!recovery} onClick={() => { if(lock.current||recovery)return;setReturnToReview(true); setStep(item); }}><span className="cv-hub-review-card-copy"><strong>{LABELS[item]}</strong><small>{sectionSummary(item, draft)}</small></span><span className="cv-hub-review-card-meta">{editedSections.includes(item) && <em>Sparat</em>}<b>Ändra</b></span></button>)}
    </div>
    <button className="cta-btn" disabled={generating || saving || !!recovery} onClick={() => { if (canUseAi) void generate(); else prepareManualPreview(); }}>{generating ? "AI:n skriver ditt CV..." : canUseAi ? "Skapa mitt CV" : "Förhandsvisa ändringar"}</button>
    <p className="cv-hub-cost-note">{canUseAi ? "AI:n används bara för den första versionen. Du kan göra hur många ändringar du vill innan dess." : "Det här CV:t uppdateras utan AI. Dina sparade ändringar visas i förhandsvisningen."}</p>
    {error && <p role="alert" className="cv-hub-error">{error}</p>}
  {accountDraftPanel}</main>;
  if (step === "preview") return <main className="mobile-shell cv-hub cv-hub-preview-page">
    
    {!saving && !recovery && !generating && <Link href={firstCv ? choicesPath : returnPath} className="cv-hub-back">← {firstCv ? "Tillbaka till valen" : "Tillbaka till profilen"}</Link>}{jobNote}
    <h1>Granska ditt CV</h1>
    {isInterview ? <button className="secondary-btn" disabled={saving || generating || !!recovery} onClick={() => setStep("about")}>Tillbaka till chatten</button> : <div className="cv-hub-edit-links" role="group" aria-label="Redigera en del av CV:t"><span aria-hidden="true">Redigera:</span>{STEPS.map((item) => <button key={item} disabled={saving || generating || !!recovery} onClick={() => { if(lock.current||recovery)return;setReturnToReview(true); setStep(item); }}>{LABELS[item]}</button>)}</div>}
    <textarea aria-label={canUseAi ? "Redigera CV-förhandsvisningen" : "CV-förhandsvisning"} className="cv-hub-preview" readOnly={!canUseAi} disabled={saving || generating || !!recovery} value={generated?.text ?? ""} onChange={(event) => { setApprovedSnapshot(null); setGenerated((current) => current ? { ...current, text: event.target.value } : current); }} rows={20} />
    {!canUseAi && <p className={styles.note}>Ändra texten genom delarna ovan eller uppgifterna nedan. CV och profilfakta hålls ihop utan AI.</p>}
    {generated && <CvFactReview manual={!canUseAi} text={generated.text} onSync={(cv) => { setApprovedSnapshot(null); setGenerated({ text: generated.text, structured: cv }); }} cv={generated.structured} approved={factsApproved} disabled={saving || generating || !!recovery}
      onApprove={(approved) => setApprovedSnapshot(approved ? cvReviewSnapshot(generated.text, generated.structured) : null)}
      onChange={(cv) => { setApprovedSnapshot(null); setGenerated({ text: renderStructuredCv(cv), structured: cv }); }} />}
    {verified.items.some(item => item.include_in_cv) && <section className="card" style={{padding:"1rem",margin:"1rem 0"}}><h2>Bekräftad erfarenhet som läggs till automatiskt</h2><pre style={{whiteSpace:"pre-wrap",fontFamily:"inherit",fontSize:".85rem"}}>{withVerifiedExperience("", verified.items)}</pre></section>}
    {verified.error && <p role="alert" className="cv-hub-error">{verified.error}</p>}
    {canUseAi && <p className={styles.note}><Link href="/privacy#ai-cv">Så används dina uppgifter när du skriver om CV:t med AI</Link>.</p>}
    {canUseAi && <button className="cv-hub-skip" disabled={generating || saving || !!recovery} onClick={() => void generate()}>{generating ? "AI:n skriver en ny version..." : "Skriv om med AI"}</button>}
    <button className="cta-btn" disabled={saving || generating || !!recovery || !factsApproved} onClick={() => void finish()}>{saving ? "Gör klart..." : "Gör mitt CV klart"}</button>
    {recoveryNotice}{error && <p role="alert" className="cv-hub-error">{error}</p>}{message && <p role="status" className="cv-hub-success">{message} <Link href="/applications">Dina ansökningar →</Link></p>}
  {accountDraftPanel}</main>;

  return <main className="mobile-shell cv-hub">
    
    {/* One compact row (back + question count) above a thin bar; the journey header above already shows the five profile steps. */}
    <div className="cv-hub-question-head">
      <div><button className="cv-hub-back" disabled={saving || generating || !!recovery} onClick={() => { if (returnToReview) { setReturnToReview(false); setStep("preview"); } else if (index <= 0 && firstCv) router.push(choicesPath); else setStep(index <= 0 ? "start" : STEPS[index - 1]); }}>← {returnToReview ? "Tillbaka till förhandsvisningen" : "Tillbaka"}</button><span>Fråga {index + 1} av {STEPS.length}</span></div>
      <div className="cv-hub-progress" role="progressbar" aria-label="Frågor i CV-formuläret" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={index + 1}><span style={{ width: `${Math.round(((index + 1) / STEPS.length) * 100)}%` }} /></div>
    </div>{jobNote}<h1>{LABELS[step]}</h1>
    <div className="cv-hub-form">
      {step === "about" && <><p>Till exempel vad du gillar, hur du är och vad du vill lära dig.</p><textarea aria-label="Kort om mig" autoFocus rows={6} value={draft.about} onChange={(event) => update("about", event.target.value)} placeholder="Skriv kort om dig själv" /></>}
      {step === "education" && <><p>Valfritt.</p><input aria-label="Skola" value={draft.school} onChange={(event) => update("school", event.target.value)} placeholder="Skola" /><input aria-label="Program eller inriktning" value={draft.program} onChange={(event) => update("program", event.target.value)} placeholder="Program eller inriktning" /><label>Planerad examen<select value={draft.graduation} onChange={(event) => update("graduation", event.target.value)}><option value="">Välj år (valfritt)</option>{YEARS.map((year) => <option key={year}>{year}</option>)}</select></label></>}
      {/* The box is only ever ticked by the person; an empty profile is not the same as "no experience". */}
      {step === "experience" && <><label className="cv-hub-check"><input type="checkbox" checked={draft.noExperience} onChange={(event) => update("noExperience", event.target.checked)} /> Jag har ingen erfarenhet ännu</label>{draft.noExperience ? <div className="cv-hub-check-note" role="status"><strong>Du behöver inte skriva något här.</strong><span> Det är helt okej att inte ha jobbat än. Gå vidare till nästa steg.{draft.experience.trim() ? " Det du har skrivit sparas inte så länge rutan är ikryssad." : ""}</span></div> : <textarea aria-label="Erfarenhet" rows={7} value={draft.experience} onChange={(event) => update("experience", event.target.value)} placeholder="Berätta om jobb, praktik, ansvar hemma eller förening" />}</>}
      {step === "skills" && <><p>Skriv eller välj bland förslagen – bara sådant du faktiskt kan.</p><textarea aria-label="Kompetenser" rows={4} value={draft.skills} onChange={(event) => update("skills", event.target.value)} placeholder="T.ex. Jag är bra på att möta kunder och har använt Excel i skolan" /><Chips label="Förslag på kompetenser" values={SKILLS} selected={draft.skills} onPick={(chip) => update("skills", draft.skills.split(",").map((item) => item.trim()).includes(chip) ? draft.skills.split(",").map((item) => item.trim()).filter((item) => item !== chip).join(", ") : append(draft.skills, chip))} /></>}
      {step === "languages" && <><p>Skriv fritt eller tryck på ett språk.</p><input aria-label="Språk" value={draft.languages} onChange={(event) => update("languages", event.target.value)} placeholder="T.ex. svenska, engelska" /><Chips label="Förslag på språk" values={LANGUAGES} selected={draft.languages} onPick={(chip) => update("languages", draft.languages.split(",").map((item) => item.trim()).includes(chip) ? draft.languages.split(",").map((item) => item.trim()).filter((item) => item !== chip).join(", ") : append(draft.languages, chip))} /></>}
      {step === "merits" && <><p>Valfritt: körkort, certifikat, förening eller en länk som visar mer om dig.</p><textarea aria-label="Meriter och certifikat" rows={4} value={draft.merits} onChange={(event) => update("merits", event.target.value)} placeholder="T.ex. HLR-utbildning, ledare i en förening" /><input aria-label="LinkedIn-länk" type="url" value={draft.linkedin} onChange={(event) => update("linkedin", event.target.value)} placeholder="LinkedIn-länk (valfritt)" /><input aria-label="Portfolio eller hemsida" type="url" value={draft.portfolio} onChange={(event) => update("portfolio", event.target.value)} placeholder="Portfolio, GitHub eller egen hemsida (valfritt)" /><input aria-label="Annan länk" type="url" value={draft.otherLink} onChange={(event) => update("otherLink", event.target.value)} placeholder="Annan länk, t.ex. ett projekt (valfritt)" /></>}
    </div>
    {error && <p role="alert" className="cv-hub-error">{error}</p>}
    {entry !== "form" && methodChoice}
    {canUseAi && step === "merits" && !returnToReview && <p className={styles.note}>AI använder dina svar för att skriva ett CV-förslag som du granskar. <Link href="/privacy#ai-cv">Så används dina uppgifter</Link>.</p>}
    <div className="cv-hub-question-actions">
      <button className="cta-btn" disabled={generating || saving || !!recovery} onClick={() => advance()}>{generating ? "AI:n skriver ditt CV..." : returnToReview ? "Spara ändringen" : step === "merits" ? canUseAi ? "Skapa CV-förslag med AI" : "Förhandsvisa mitt CV" : "Fortsätt"}</button>
      <button className="cv-hub-skip" disabled={generating || saving || !!recovery} onClick={() => advance(true)}>{returnToReview ? "Spara och återgå till förhandsvisningen" : step === "merits" ? canUseAi ? "Hoppa över och skapa CV-förslag" : "Hoppa över och förhandsvisa" : "Hoppa över"}</button>
    </div>
    {/* Bekräftad erfarenhet visas i förhandsvisningen; i profilbygget finns "Pausa och fortsätt senare" redan i stegrubriken. */}
    <p className="cv-hub-draft-note"><UiIcon name="info" width="17" />{draftStorageUnavailable ? "Utkastet kunde inte sparas på den här enheten. Stanna på sidan tills du har granskat och gjort CV:t klart." : "Sparas på den här enheten medan du skriver."}</p>
    {!draftStorageUnavailable && (!inJourney || firstCv) && !generating && <Link className="cv-hub-save-later" href={returnPath}>Fortsätt senare <UiIcon name="arrow" width="16" /></Link>}
  {accountDraftPanel}</main>;
}
