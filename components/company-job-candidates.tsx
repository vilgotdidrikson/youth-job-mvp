"use client";
import { applicationCountLabel } from "@/lib/product-copy";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCompanyCandidates } from "@/hooks/use-company-candidates";
import { COMPANY_ROUTES, companyJobCandidatesHref } from "@/lib/company-navigation";
import { filterCandidates, selectCandidate } from "@/lib/candidate-selection";
import { createLatestRead, type ReadState } from "@/lib/latest-read";
import { readCandidateCv, type CandidateCv } from "@/lib/candidate-cv-client";
import { reviewCandidate } from "@/lib/matching";
import { jobPublicationLabel } from "@/lib/job-publication";
import { TabList } from "@/components/tab-list";
import { tabPanelProps } from "@/lib/tab-keyboard";
import { ModalDialog } from "@/components/modal-dialog";
import { UiIcon } from "@/components/ui-icon";
import { ApplicationVideo } from "@/components/application-video";
import { CompanyApplicationQuestions } from "@/components/company-application-questions";
import { CandidateRecruitmentProfile } from "@/components/candidate-recruitment-profile";
import { CandidateAssessmentPanel } from "@/components/candidate-assessment-panel";
import { CandidateVerifiedJobBadge } from "@/components/verified-job-badge";
import { RecruitmentSummary } from "@/components/recruitment-summary";
import { WorkplacePreference } from "@/components/workplace-preference";
import { StatusBadge, type BadgeStatus } from "@/components/status-badge";
import type { JobPost, CandidateFeedItem, SwipeDecision } from "@/lib/types";
import styles from "./company-job-candidates.module.css";

type Props = { userId: string; jobs: JobPost[]; verified: boolean; jobId: string | null; candidateId: string | null };
export function CompanyJobCandidates({ userId, jobs, verified, jobId, candidateId }: Props) {
  const ownedJobs = jobs.filter(job => job.company_user_id === userId);
  const job = ownedJobs.find(row => row.id === jobId);
  if (!verified) return <section className={styles.empty}><h1>Ansökningar</h1><p>Företaget behöver verifieras innan ni kan granska ansökningar.</p><Link href={COMPANY_ROUTES.listings}>Till era annonser</Link></section>;
  if (!job) return <section className={styles.workspace}>
    <header className={styles.heading}><h1>{jobId ? "Annonsen är inte tillgänglig" : "Välj annons"}</h1><p>{jobId ? "Välj en av era annonser för att se dess ansökningar." : "Öppna den annons ni vill granska ansökningar för."}</p></header>
    <div className={styles.jobs}>{ownedJobs.map(row => <Link className={styles.job} key={row.id} href={companyJobCandidatesHref(row.id)}><span><strong>{row.title}</strong><span>{jobPublicationLabel(row)}</span></span><UiIcon name="arrow" width="20" /></Link>)}</div>
    {!ownedJobs.length && <section className={styles.empty}><h2>Inga annonser ännu</h2><Link href={COMPANY_ROUTES.create} className="cta-btn">Skapa annons</Link></section>}
    <Link className={styles.back} href={COMPANY_ROUTES.listings}><UiIcon name="chevron-left" width="18" />Till era annonser</Link>
  </section>;
  return <JobApplications key={`${userId}:${job.id}`} userId={userId} job={job} candidateId={candidateId} />;
}

function JobApplications({ userId, job, candidateId }: { userId: string; job: JobPost; candidateId: string | null }) {
  const router = useRouter();
  const { state, reload } = useCompanyCandidates(userId, job.id);
  const [filterChoice, setCandidateFilter] = useState<"pending" | "all">(candidateId ? "all" : "pending");
  const [candidateSearch, setCandidateSearch] = useState("");
  const [candidateActionKey, setCandidateActionKey] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");
  const writeLock = useRef(false);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const candidateFeed = state.status === "ready" ? state.value.candidates : [];
  const pendingCandidates = candidateFeed.filter(candidate => !candidate.reviewDecision);
  const candidateFilter = candidateId && candidateFeed.some(row => row.youthUserId === candidateId && row.reviewDecision) ? "all" : filterChoice;
  const displayedCandidates = candidateFilter === "all" ? candidateFeed : pendingCandidates;
  const filteredCandidates = filterCandidates(displayedCandidates, candidateSearch);
  const selectedCandidateId = candidateId ? `${job.id}:${candidateId}` : null;
  const selectedCandidate = selectCandidate(filteredCandidates, selectedCandidateId);
  const selectedKey = selectedCandidate ? `${job.id}:${selectedCandidate.youthUserId}` : "";
  const selectedConversation = state.status === "ready" && selectedCandidate ? state.value.conversations.find(row => row.job_id === job.id && row.youth_user_id === selectedCandidate.youthUserId) : null;
  const [cvEpoch, setCvEpoch] = useState(0);
  const [matchedConversationId, setMatchedConversationId] = useState<string | null>(null);
  const [cvState, setCvState] = useState<{ key: string; source: object; state: ReadState<CandidateCv> }>();
  const cvReader = useRef<ReturnType<typeof createLatestRead<CandidateCv, CandidateFeedItem>> | null>(null);
  useEffect(() => {
    if (!selectedKey) return;
    const current = createLatestRead<CandidateCv, CandidateFeedItem>({
      read: async (candidate, signal) => {
        if (`${candidate.job.id}:${candidate.youthUserId}` !== selectedKey) throw new Error("Ansökan har ändrats.");
        return readCandidateCv(job.id, candidate.youthUserId, signal);
      }, update: next => setCvState({ key: selectedKey, source: state, state: next }), errorMessage: "CV:t kunde inte öppnas. Försök igen.",
    });
    cvReader.current = current;
    return () => { current.stop(); if (cvReader.current === current) cvReader.current = null; };
  }, [selectedKey, job.id, cvEpoch, state]);
  const candidateCv = cvState?.key === selectedKey && cvState.source === state && cvState.state.status === "ready" ? cvState.state.value : null;
  const openingUploadedCv = cvState?.key === selectedKey && cvState.source === state && cvState.state.status === "loading";
  const uploadedCvError = cvState?.key === selectedKey && cvState.source === state && cvState.state.status === "error" ? cvState.state.message : "";
  const closeCv = () => { cvReader.current?.stop(); setCvState(undefined); setCvEpoch(value => value + 1); };
  // On mobile the list and the candidate are separate screens, so opening one adds a history entry
  // and the browser's Back returns to the list. Desktop shows both and keeps replacing the address.
  const openedFromList = useRef(false);
  const chooseCandidate = (id?: string, fromList = false) => {
    const href = companyJobCandidatesHref(job.id, id);
    const separateScreens = fromList && id && typeof window.matchMedia === "function" && window.matchMedia("(max-width: 720px)").matches;
    if (separateScreens) { openedFromList.current = true; window.history.pushState(null, "", href); }
    else window.history.replaceState(null, "", href);
  };
  const backToList = () => {
    closeCv();
    if (openedFromList.current) { openedFromList.current = false; window.history.back(); }
    else chooseCandidate();
  };
  const [section, setSection] = useState<"assessment" | "profile" | "cv" | "answers">("assessment");
  const handleApplicantDecision = async (candidate: CandidateFeedItem, decision: SwipeDecision) => {
    if (writeLock.current || candidate.job.id !== job.id || candidate.job.company_user_id !== userId) return;
    writeLock.current = true; setCandidateActionKey(`${job.id}:${candidate.youthUserId}`); setActionError("");
    try {
      const result = await reviewCandidate(job.id, candidate.youthUserId, decision);
      if (!alive.current) return;
      if (decision === "interested" && result?.conversation_id) {
        setMatchedConversationId(result.conversation_id);
        router.push(`/chats?conversation=${encodeURIComponent(result.conversation_id)}`);
        return;
      }
      chooseCandidate(); await reload();
    } catch (error) { if (alive.current) setActionError(error instanceof Error ? error.message : "Beslutet kunde inte sparas."); }
    finally { writeLock.current = false; if (alive.current) setCandidateActionKey(null); }
  };
  const candidateName = (candidate: CandidateFeedItem) => candidate.profile?.full_name || "Anonym kandidat";
  const initials = (candidate: CandidateFeedItem) => (candidate.profile?.full_name?.trim().split(/\s+/).slice(0, 2).map(part => part.charAt(0)).join("") || "?").toUpperCase();
  const meta = (candidate: CandidateFeedItem) => [candidate.profile?.age ? `${candidate.profile.age} år` : "", candidate.profile?.city].filter(Boolean).join(" · ");
  const status = (candidate: CandidateFeedItem): BadgeStatus => candidate.reviewDecision === "interested" ? "matched" : candidate.reviewDecision ? "closed" : "new";
  const detailOpen = Boolean(candidateId && selectedCandidate);
  const position = selectedCandidate ? filteredCandidates.findIndex(row => row.youthUserId === selectedCandidate.youthUserId) + 1 : 0;
  const sections = [{ value: "assessment", label: "Underlag" }, { value: "profile", label: "Profil" }, { value: "cv", label: "CV" }, { value: "answers", label: "Svar" }] as const;
  return <section className={`company-applicants ${styles.workspace}`} aria-label="Ansökningar till vald annons" data-detail={detailOpen ? "open" : "closed"}>
    <header className={styles.heading}>
      <div><h1>Ansökningar</h1><p><span>{job.title}{state.status === "ready" ? ` · ${applicationCountLabel(candidateFeed.length)}` : ""}</span><Link className={styles.switchJob} href={COMPANY_ROUTES.candidates}>Byt annons<UiIcon name="chevron-right" width="16" height="16" /></Link></p></div>
      {state.status === "ready" && candidateFeed.length > 0 && <TabList id="company-applications" label="Visa ansökningar" className="company-application-tabs" items={[{ value: "pending", label: <>Att granska <span>{pendingCandidates.length}</span></> }, { value: "all", label: <>Alla <span>{candidateFeed.length}</span></> }]} value={candidateFilter} onChange={(filter) => {setCandidateFilter(filter);chooseCandidate();closeCv();}} />}
    </header>
    {matchedConversationId && <p role="status" className={styles.match}><UiIcon name="check" width="18" height="18" />Ni kan nu chatta. <Link href={`/chats?conversation=${encodeURIComponent(matchedConversationId)}`}>Öppna chatten</Link></p>}
    <RecruitmentSummary company jobId={job.id} />
    {actionError && <p role="alert" className={styles.alert}>{actionError}</p>}
    {state.status === "loading" ? <div className={styles.loading} role="status"><span /><span /><span /><p>Hämtar ansökningar…</p></div> : state.status === "error" ? <section className={styles.empty}><p role="alert">{state.message}</p><button className="secondary-btn" type="button" onClick={() => void reload()}>Försök igen</button></section> : <>
          {candidateFilter === "pending" && !pendingCandidates.length && candidateFeed.length > 0 ? <section className={styles.empty} {...tabPanelProps("company-applications", candidateFilter)}><span className={styles.emptyIcon}><UiIcon name="check" width="28" height="28" /></span><h2>Alla ansökningar är granskade</h2><p>Tidigare kandidater och deras kompletteringar finns kvar under Alla ansökningar.</p><button type="button" className="secondary-btn" onClick={() => setCandidateFilter("all")}>Visa alla ansökningar</button></section> : candidateFeed.length === 0 ? (
            <div className={styles.empty} {...tabPanelProps("company-applications", candidateFilter)}><span className={styles.emptyIcon}><UiIcon name="users" width="28" height="28" /></span><h2>Inga ansökningar ännu</h2><p>När någon söker den här annonsen visas ansökan här.</p></div>
          ) : (
            <div className={styles.layout} {...tabPanelProps("company-applications", candidateFilter)}>
              <div className={styles.listColumn}><label className={styles.search}><span>Sök bland ansökningar</span><UiIcon name="search" width="20" height="20" /><input type="search" value={candidateSearch} onChange={(event) => {setCandidateSearch(event.target.value);chooseCandidate();closeCv();}} placeholder="Sök på namn…" /></label><div className={styles.list}>
                {filteredCandidates.map((candidate) => {
                  const isSelected = selectedCandidate?.youthUserId === candidate.youthUserId && selectedCandidate?.job.id === candidate.job.id;
                  return <button key={`${candidate.youthUserId}-${candidate.job.id}`} type="button" className={`company-applicant-row ${styles.row}`} aria-pressed={isSelected} onClick={() => { chooseCandidate(candidate.youthUserId, true); closeCv(); setSection("assessment"); }}>
                    <span className={styles.avatar} aria-hidden="true">{initials(candidate)}</span>
                    <span className={styles.rowMain}><strong>{candidateName(candidate)}</strong>{meta(candidate) && <small>{meta(candidate)}</small>}</span>
                    <StatusBadge status={status(candidate)} />
                  </button>;
                })}
              </div>{candidateSearch.trim() && !filteredCandidates.length && <p className={styles.searchEmpty} role="status">Inga ansökningar matchar din sökning.</p>}</div>
              {!selectedCandidate && <section className={`${styles.empty} ${styles.detailEmpty}`}><h2>{selectedCandidateId ? "Ansökan är inte tillgänglig" : "Ingen kandidat att visa"}</h2><p>{selectedCandidateId ? "Välj en annan kandidat i listan för att fortsätta." : "Prova ett annat namn för att hitta en ansökan."}</p></section>}
              {selectedCandidate && <article className={`company-candidate-profile ${styles.detail}`} data-section={section} aria-label={`Ansökan från ${candidateName(selectedCandidate)}`}>
                <nav key={`bar:${selectedKey}`} className={styles.mobileBar} aria-label="Ansökan"><button type="button" className={styles.backButton} onClick={backToList} aria-label="Tillbaka till ansökningarna"><UiIcon name="chevron-left" width="20" height="20" /></button><strong>Ansökan</strong>{position > 0 && <span>{position} av {filteredCandidates.length}</span>}</nav>
                <header key={`head:${selectedKey}`} className={styles.profileHead}><div className={styles.profileAvatar} aria-hidden="true">{initials(selectedCandidate)}</div><div><h2>{candidateName(selectedCandidate)} <StatusBadge status={status(selectedCandidate)} /></h2><CandidateVerifiedJobBadge key={`${selectedCandidate.job.id}:${selectedCandidate.youthUserId}`} youthUserId={selectedCandidate.youthUserId} jobId={selectedCandidate.job.id}/><span>{[meta(selectedCandidate) || "Plats ej angiven", `Sökte ${selectedCandidate.job.title}`].join(" · ")}</span></div></header>
                <div key={`sections:${selectedKey}`} className={styles.sectionSwitch} role="group" aria-label="Visa del av ansökan">{sections.map(item => <button key={item.value} type="button" aria-pressed={section === item.value} onClick={() => setSection(item.value)}>{item.value === "assessment" && <UiIcon name="sparkle" width="16" height="16" />}{item.label}</button>)}</div>
                <section key={`cv:${selectedKey}`} className={styles.slice} data-part="cv" aria-label="Kandidatens CV"><button type="button" className="secondary-btn company-candidate-cv-button" onClick={() => void cvReader.current?.load(selectedCandidate)} disabled={openingUploadedCv}>{openingUploadedCv ? "Hämtar CV..." : "Öppna CV"}</button>{uploadedCvError && <p role="alert" className="company-candidate-cv-error">{uploadedCvError}</p>}</section>
                <div key={`video:${job.id}:${selectedCandidate.youthUserId}`} className={styles.slice} data-part="profile"><ApplicationVideo jobId={job.id} candidateId={selectedCandidate.youthUserId} /></div>
                <div key={`questions:${selectedKey}`} className={styles.slice} data-part="answers"><CompanyApplicationQuestions jobId={job.id} youthId={selectedCandidate.youthUserId} canAsk={job.status === "active" && job.is_active !== false && job.publication_status === "published" && selectedCandidate.application?.status === "submitted" && selectedCandidate.reviewDecision !== "skip"} /></div>
                <div key={`workplace:${selectedCandidate.job.id}:${selectedCandidate.youthUserId}`} className={styles.slice} data-part="profile"><WorkplacePreference job={selectedCandidate.job} youthId={selectedCandidate.youthUserId} readOnly/></div>
                <div key={`disclosure:${selectedCandidate.job.id}:${selectedCandidate.youthUserId}`} className={`${styles.slice} ${styles.sliceLast}`} data-part="profile"><CandidateRecruitmentProfile jobId={selectedCandidate.job.id} youthId={selectedCandidate.youthUserId}/></div>
                <div key={`assessment:${selectedCandidate.job.id}:${selectedCandidate.youthUserId}`} className={styles.assessment} data-part="assessment"><CandidateAssessmentPanel jobId={selectedCandidate.job.id} youthUserId={selectedCandidate.youthUserId} application={selectedCandidate.application} /></div>
                {selectedCandidate.reviewDecision ? <section key={`reviewed:${selectedKey}`} className={`company-reviewed-application ${styles.reviewed}`}><UiIcon name={selectedCandidate.reviewDecision === "interested" ? "check" : "info"} width="22" /><div><strong>{selectedCandidate.reviewDecision === "interested" ? "Ni har visat intresse" : "Ansökan är avslutad"}</strong><p>Ansökan och kompletteringarna finns kvar här som underlag.</p></div>{selectedCandidate.reviewDecision === "interested" && <Link href={selectedConversation ? `/chats?conversation=${selectedConversation.id}` : "/chats"} className="secondary-btn">Öppna chatten <UiIcon name="arrow" width="16" /></Link>}</section> : (() => {
                  const actionKey = `${selectedCandidate.job.id}:${selectedCandidate.youthUserId}`;
                  const isDeciding = candidateActionKey === actionKey;
                  return <section key={`decision:${selectedKey}`} aria-label="Beslut om ansökan" className={`company-candidate-decision ${styles.decision}`}>
                    <button
                      type="button"
                      className="cta-btn"
                      disabled={candidateActionKey !== null}
                      onClick={() => void handleApplicantDecision(selectedCandidate, "interested")}
                    >
                      {isDeciding ? "Sparar..." : <><UiIcon name="check" width="20" height="20" />Intresserad<span className={styles.longLabel}> – öppna chatt</span></>}
                    </button>
                    <button
                      type="button"
                      className="secondary-btn"
                      disabled={candidateActionKey !== null}
                      onClick={() => {
                        if (window.confirm(`Markera ${selectedCandidate.profile?.full_name || "den här kandidaten"} som inte aktuell för ${selectedCandidate.job.title}?`)) {
                          void handleApplicantDecision(selectedCandidate, "skip");
                        }
                      }}
                    >
                      {isDeciding ? "Sparar..." : <><UiIcon name="close" width="20" height="20" />Inte aktuell</>}
                    </button>
                  </section>;
                })()}
              </article>}
            </div>
          )}
</>}
      {candidateCv && selectedCandidate && <ModalDialog label="Kandidatens CV" onClose={() => closeCv()} className="mnw-candidate-cv-modal"><div className="candidate-cv-dialog"><header><div><p>Fullständigt CV</p><h2>{selectedCandidate.profile?.full_name || "Anonym kandidat"}</h2><CandidateVerifiedJobBadge key={`${selectedCandidate.job.id}:${selectedCandidate.youthUserId}`} youthUserId={selectedCandidate.youthUserId} jobId={selectedCandidate.job.id}/><span>{[selectedCandidate.profile?.age ? `${selectedCandidate.profile.age} år` : "", selectedCandidate.profile?.city].filter(Boolean).join(" · ") || "Plats ej angiven"}</span></div><button type="button" onClick={() => closeCv()} aria-label="Stäng CV">×</button></header>{candidateCv.kind === "pdf" ? <CandidatePdf file={candidateCv.file} title={`CV för ${selectedCandidate.profile?.full_name || "kandidat"}`} /> : <article><p>{candidateCv.text}</p></article>}</div></ModalDialog>}
</section>;
}

function CandidatePdf({ file, title }: { file: Blob; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const target = frame.current;
    if (!target) return;
    const url = URL.createObjectURL(file);
    target.src = url;
    return () => {
      target.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [file]);
  return <iframe ref={frame} title={title} />;
}
