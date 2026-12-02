"use client";

import { searchDetailLabels, type JobSearchFilters } from "@/lib/job-search";
import { useJobImpression } from "@/hooks/use-job-impression";
import { jobCities } from "@/lib/job-workplaces";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { UiIcon } from "./ui-icon";
import styles from "./job-discovery.module.css";
import type { JobPost, SwipeDecision } from "@/lib/types";

interface JobSwipeDeckProps {
  searchFilters?: JobSearchFilters; disabled?: boolean;
  onSeen?: (id: string) => Promise<void>;
  jobs: JobPost[];
  onDecision: (job: JobPost, decision: SwipeDecision) => Promise<void>;
  onSave: (job: JobPost, saved: boolean) => Promise<void>;
  savedIds: Set<string>;
  emptyTitle: string;
  emptySubtitle: string;
  onClearFilters?: () => void;
  interestedLabel: string;
  skipLabel: string;
  swipeHint: string;
}

const HINT_KEY = "mnw-swipe-hint-seen";
// Jobs without a photo get one of three calm compositions, stable per job, so consecutive cards differ.
const illustrationVariant = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 3;
// One gentle right/left tilt on the first visit shows that the card can be swiped.
const HINT_STEPS: [x: number, at: number][] = [[56, 900], [0, 1650], [-56, 2050], [0, 2800]];

export function JobSwipeDeck({ searchFilters, disabled = false, onSeen, jobs, onDecision, onSave, savedIds, emptyTitle, emptySubtitle, onClearFilters, interestedLabel, skipLabel, swipeHint }: JobSwipeDeckProps) {
  const [dragX, setDragX] = useState(0);
  const [hintX, setHintX] = useState(0);
  const hintTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [flyDir, setFlyDir] = useState<"left" | "right" | null>(null);
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const startX = useRef<number | null>(null);
  const startY = useRef(0);
  const suppressClick = useRef(false);
  const activePointer = useRef<number | null>(null);
  const actionLock = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentJob = jobs[0];
  const cardRef = useJobImpression(currentJob?.id, onSeen);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const hasJob = Boolean(currentJob);
  const stopHint = () => {
    hintTimers.current.forEach(clearTimeout); hintTimers.current = [];
    setHintX(0);
    try { localStorage.setItem(HINT_KEY, "1"); } catch {}
  };
  useEffect(() => {
    if (!hasJob || disabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try { if (localStorage.getItem(HINT_KEY)) return; } catch { return; }
    hintTimers.current = HINT_STEPS.map(([x, at]) => setTimeout(() => setHintX(x), at));
    hintTimers.current.push(setTimeout(() => { try { localStorage.setItem(HINT_KEY, "1"); } catch {} }, HINT_STEPS[HINT_STEPS.length - 1][1]));
    return () => { hintTimers.current.forEach(clearTimeout); hintTimers.current = []; };
  }, [hasJob, disabled]);

  const resetDrag = () => { startX.current = null; activePointer.current = null; setDragX(0); };
  const decide = (decision: SwipeDecision) => {
    if (!currentJob || disabled || actionLock.current) return;
    actionLock.current = true;
    stopHint();
    setBusy(true); setActionError(""); resetDrag();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) setFlyDir(decision === "interested" ? "right" : "left");
    timer.current = setTimeout(() => {
      void onDecision(currentJob, decision).catch(() => {
        setActionError("Ditt val kunde inte sparas. Försök igen.");
      }).finally(() => { actionLock.current = false; setBusy(false); setFlyDir(null); });
    }, reduced ? 0 : 160);
  };
  const save = async () => {
    if (!currentJob || disabled || saving) return;
    setSaving(true); setActionError("");
    try { await onSave(currentJob, !savedIds.has(currentJob.id)); }
    catch { setActionError("Jobbet kunde inte sparas. Försök igen."); }
    finally { setSaving(false); }
  };

  if (!currentJob) return <section className={styles.empty} aria-live="polite"><span className={styles.emptyIcon}><UiIcon name="discover" width="32" height="32"/></span><h2>{emptyTitle}</h2><p>{emptySubtitle}</p><>{onClearFilters ? <button type="button" className={styles.textLink} onClick={onClearFilters}>Rensa filter <UiIcon name="chevron-right" width="16" height="16"/></button> : <Link href="/swipe" className={styles.textLink}>Utforska jobb <UiIcon name="chevron-right" width="16" height="16"/></Link>}</></section>;
  const image = currentJob.image_url?.split(",")[0]?.trim();
  const saved = savedIds.has(currentJob.id);
  const offsetX = dragX || hintX;
  const company = currentJob.company_name || "Arbetsgivare";
  const reasons = currentJob.discovery?.reasons ?? [];
  const detailsHref = `/jobb/${encodeURIComponent(currentJob.id)}`;
  const locked = disabled || busy || saving;
  // Arrow keys mirror the swipe while focus is in the deck; fields and selects keep their own arrows.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || (event.target as HTMLElement).closest("input,textarea,select")) return;
    if (event.key === "ArrowRight") { event.preventDefault(); decide("interested"); }
    else if (event.key === "ArrowLeft") { event.preventDefault(); decide("skip"); }
  };
  return <div className={styles.deck} onKeyDown={onKeyDown}>
    <div className={styles.stack}>
      {jobs.length > 2 && <div className={`${styles.nextCard} ${styles.thirdCard}`} aria-hidden="true"/>}{jobs.length > 1 && <div className={styles.nextCard} aria-hidden="true"/>}
      <article key={currentJob.id} ref={cardRef} className={styles.jobCard} tabIndex={0} aria-label={`${currentJob.title} hos ${company}`} aria-describedby="swipe-keyboard-hint"
        style={{ transform: flyDir ? `translateX(${flyDir === "right" ? 600 : -600}px) rotate(${flyDir === "right" ? 12 : -12}deg)` : `translateX(${offsetX}px) rotate(${offsetX * .025}deg)`, transition: startX.current !== null ? "none" : hintX ? "transform 650ms cubic-bezier(.34, 1.4, .64, 1)" : undefined }}
        onPointerDown={event => { if (hintTimers.current.length) stopHint(); if (disabled || busy || saving || actionLock.current || startX.current !== null || !event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest("button,input,textarea,select")) return; activePointer.current = event.pointerId; startX.current = event.clientX; startY.current = event.clientY; suppressClick.current = false; }}
        onPointerMove={event => { if (startX.current !== null && event.pointerId === activePointer.current) { const dx=event.clientX-startX.current, dy=event.clientY-startY.current; if (Math.abs(dx)>10 && Math.abs(dx)>Math.abs(dy)*1.2) { suppressClick.current=true; event.currentTarget.setPointerCapture(event.pointerId); setDragX(dx); } } }}
        onClickCapture={event => {if(suppressClick.current) {event.preventDefault();event.stopPropagation();suppressClick.current=false;}}}
        onDragStart={event => event.preventDefault()}
        onPointerUp={event => { if (startX.current === null || event.pointerId !== activePointer.current) return; const delta = event.clientX - startX.current; if (suppressClick.current && delta > 60) decide("interested"); else if (suppressClick.current && delta < -60) decide("skip"); else resetDrag(); }}
        onPointerCancel={event => { if (event.pointerId === activePointer.current) resetDrag(); }} onLostPointerCapture={event => { if (event.pointerId === activePointer.current) resetDrag(); }}>
        <div className={styles.media}>
          {image ? <Image src={image} alt="" fill sizes="(max-width: 720px) 100vw, 440px" priority draggable={false} className={styles.jobImage}/> : <div className={styles.imageFallback} data-variant={illustrationVariant(currentJob.id)} aria-hidden="true"><i/><span/><span/></div>}
          <div className={styles.imageShade}/>
          {reasons.length > 0 && <span className={styles.fitBadge}><UiIcon name="check" width="14" height="14"/>Passar dig bra</span>}
          <button className={styles.bookmark} type="button" aria-label={saved ? "Ta bort sparat jobb" : "Spara jobbet till senare"} aria-pressed={saved} disabled={locked} onClick={() => void save()}><UiIcon name="bookmark" width="20" height="20" fill={saved ? "currentColor" : "none"}/></button>
          <p className={styles.company}><span className={styles.companyMark} aria-hidden="true">{company.trim().charAt(0).toUpperCase()}</span><span>{company}</span></p>
        </div>
        {Math.abs(offsetX) > 20 && <span className={`${styles.swipeFeedback} ${offsetX > 0 ? styles.feedbackYes : ""}`} aria-hidden={hintX ? true : undefined}>{offsetX > 0 ? "Intresserad" : "Inte nu"}</span>}
        <div className={styles.cardBody}>
          <h2>{currentJob.title}</h2>
          {currentJob.description && <p className={styles.cardDescription}>{currentJob.description}</p>}
          <div className={styles.cardChips}>{[jobCities(currentJob), currentJob.employment_type, currentJob.salary_per_hour].filter(Boolean).map((text, index) => <span key={index}>{index === 0 && <UiIcon name="pin" width="14" height="14"/>}{text}</span>)}</div>
          <Link className={styles.detailsLink} href={detailsHref}>Detaljer <UiIcon name="chevron-right" width="16" height="16"/></Link>
        </div>
      </article>
    </div>
    <div className={styles.actions}>
      <button type="button" className={styles.action} disabled={locked} onClick={() => decide("skip")}><span className={styles.actionIcon}><UiIcon name="close" width="24" height="24"/></span><span>{skipLabel}</span></button>
      <button type="button" className={`${styles.action} ${styles.interested}`} disabled={locked} onClick={() => decide("interested")}><span className={styles.actionIcon}><UiIcon name="heart" width="26" height="26"/></span><span>{interestedLabel}</span></button>
      <button type="button" className={styles.action} aria-pressed={saved} disabled={locked} onClick={() => void save()}><span className={styles.actionIcon}><UiIcon name="bookmark" width="22" height="22" fill={saved ? "currentColor" : "none"}/></span><span>{saved ? "Sparat" : "Spara"}</span></button>
    </div>
    {searchFilters && searchDetailLabels(currentJob, searchFilters).map(label => <p className={styles.swipeHint} key={label}>{label}</p>)}
    <p className={styles.swipeHint} role="status">{busy ? "Sparar ditt val…" : null}</p>
    <p id="swipe-keyboard-hint" className={styles.srOnly}>{swipeHint}</p>
    {actionError && <p role="alert" className={styles.error}>{actionError}</p>}
  </div>;
}
