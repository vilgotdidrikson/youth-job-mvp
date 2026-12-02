"use client";
import { CandidateRecruitmentNotice } from "@/components/recruitment-privacy-notice";

import { ApplicationAiPreference } from "@/components/application-ai-preference";
import { BrandLogo } from "@/components/brand-logo";
import { readSearchFilters, SALARY_SEARCH_UNITS, searchHref, updateSearchFilter, type SearchFilterValues } from "@/lib/job-search";
import { WORK_TIMES, localIsoDate, practicalFacts, readPracticalDetails } from "@/lib/job-practical";
import { categoryLabel } from "@/lib/job-categories";
import { jobCities } from "@/lib/job-workplaces";



import Link from "next/link";
import {NotificationLink} from "./notification-link";
import { useState } from "react";
import { JobSearchDialog } from "./job-search-dialog";
import { JobSwipeDeck } from "./job-swipe-deck";
import { UiIcon } from "./ui-icon";
import styles from "./job-discovery.module.css";
import type { JobPost, SwipeDecision } from "@/lib/types";

export type DiscoveryFilterValues = SearchFilterValues;
export interface DiscoveryFilterOptions { cities: string[]; categories: string[]; employmentTypes: string[]; }
interface Props {
  undoTitle?: string; undoing?: boolean; undoDisabled?: boolean; onUndo?: () => Promise<void>;
  resultCount?: number; hasMore?: boolean; onLoadMore?: () => void; onSeen?: (id: string) => Promise<void>;
  jobs: JobPost[]; savedJobs: JobPost[]; savedIds: Set<string>; showingSaved: boolean;
  cvCompleted: boolean; draftCount: number; loading: boolean; error: string; notice?:string;
  filters: DiscoveryFilterValues; options: DiscoveryFilterOptions;
  onFiltersChange: (values: DiscoveryFilterValues) => void;
  onFilter: (key: keyof DiscoveryFilterValues, value: string) => void;
  onDecision: (job: JobPost, decision: SwipeDecision, aiConsent?: boolean) => Promise<void>;
  onSave: (job: JobPost, saved: boolean) => Promise<void>;
}

export function JobDiscovery({ resultCount, undoTitle, undoing, undoDisabled, onUndo, hasMore, onLoadMore, onSeen, jobs, savedJobs, savedIds, showingSaved, cvCompleted, loading, error, notice, filters, options, onFilter, onFiltersChange, onDecision, onSave }: Props) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const current = jobs[0];
  const [aiJobId, setAiJobId] = useState<string | null>(null);
  const reset = () => onFiltersChange(readSearchFilters(new URLSearchParams()));
  const cardsHref = searchHref("/swipe", filters);
  const activeFilters = Object.values(filters).some(Boolean);
  const filterLabel = (key: string, value: string) => key === "category" ? categoryLabel(value) : key === "workTime" ? WORK_TIMES[value as keyof typeof WORK_TIMES] : key === "nearbyCity" ? `Inom ca ${filters.radiusKm} km från ${value} centrum` : key === "salaryUnit" ? `${SALARY_SEARCH_UNITS[value as keyof typeof SALARY_SEARCH_UNITS]}${filters.salaryMin ? ` från ${filters.salaryMin} kr` : ""}` : key === "onlyKnown" ? "Bara angivna uppgifter" : value;
  const removeFilter = (key: keyof DiscoveryFilterValues) => onFiltersChange(updateSearchFilter(filters, key, ""));

  const savedHref = `${cardsHref}${activeFilters ? "&" : "?"}saved=1`;
  const activeCount = Object.entries(filters).filter(([key, value]) => value && key !== "radiusKm" && key !== "query" && key !== "salaryMin").length;
  const facts = current ? [
    { label: "Plats", value: jobCities(current) },
    { label: "Anställning", value: current.employment_type },
    ...practicalFacts(readPracticalDetails(current.practical_details), localIsoDate()),
    { label: "Lön", value: current.salary_per_hour },
  ].filter(fact => fact.value) : [];
  const reasons = current?.discovery?.reasons ?? [];
  const count = loading ? "Hämtar jobb…" : `${resultCount ?? jobs.length} jobb${activeFilters ? " med dina sökval" : " att upptäcka"}.`;

  return <main className={styles.page}>
    <header className={styles.header}>
      <div className={styles.mobileTop}><Link href="/swipe" className={styles.mobileBrand} aria-label="MatchnWork – upptäck jobb"><BrandLogo variant="mark"/></Link><NotificationLink/></div>
      <div className={styles.titleBlock}><h1>{showingSaved ? "Dina sparade jobb." : "Hitta något som passar dig."}</h1><p role={showingSaved ? undefined : "status"}>{showingSaved ? "Jobben du vill återkomma till, samlade på ett ställe." : <>Jobb nära dig, på dina villkor. <span className={styles.count}>{count}</span></>}</p></div>
      <div className={styles.headerControls}>
        <nav className={styles.segmented} aria-label="Visa jobb som"><Link href={cardsHref} aria-current={!showingSaved ? "page" : undefined}><UiIcon name="card" width="16" height="16"/>Kort</Link><Link href={searchHref("/kartan", filters)}><UiIcon name="map" width="16" height="16"/>Karta</Link><Link href={savedHref} aria-current={showingSaved ? "page" : undefined}><UiIcon name="bookmark" width="16" height="16"/>Sparade</Link></nav>
        {!showingSaved && <button type="button" className={styles.filterButton} aria-label={activeCount ? `Filtrera jobb, ${activeCount} aktiva filter` : "Filtrera jobb"} onClick={() => setFiltersOpen(true)}><UiIcon name="filter" width="20" height="20"/><span>Filter{activeCount ? ` · ${activeCount}` : ""}</span>{activeCount > 0 && <i className={styles.filterDot} aria-hidden="true"/>}</button>}
      </div>
    </header>
    {!showingSaved && <div className={styles.searchRow}>
      <div className={styles.searchBox}><label htmlFor="discovery-search">Sök jobb</label><UiIcon name="search" width="20" height="20"/><input id="discovery-search" type="search" maxLength={200} value={filters.query} placeholder="Jobb, företag eller sökord" onChange={event => onFilter("query", event.target.value)}/>{filters.query && <button type="button" onClick={() => onFilter("query", "")} aria-label="Rensa söktext"><UiIcon name="close" width="18" height="18"/></button>}</div>
      {activeCount > 0 && <div className={styles.filters}>{Object.entries(filters).filter(([key,value]) => value && key !== "radiusKm" && key !== "query" && key !== "salaryMin").map(([key,value]) => <button type="button" key={key} className={styles.filterChip} onClick={() => removeFilter(key as keyof DiscoveryFilterValues)} aria-label={`Ta bort filter ${filterLabel(key, value)}`}>{filterLabel(key, value)}<UiIcon name="close" width="14" height="14"/></button>)}<button type="button" className={styles.clearFilters} onClick={reset}>Rensa</button></div>}
    </div>}
    <div className={styles.layout}><section className={styles.mainColumn} aria-label="Upptäck jobb">
      {(undoTitle || undoing) && <div className={styles.undoNotice}><span role="status">{undoing ? "Ångrar bortvalet…" : `Du valde Inte nu för ${undoTitle}.`}</span><button type="button" className={styles.secondaryButton} disabled={undoing || undoDisabled} onClick={() => void onUndo?.()} aria-label={`Ångra bortval av ${undoTitle ?? "jobbet"}`}>Ångra</button></div>}
      {notice && <p className={styles.sentNotice} role="status"><UiIcon name="check" width="17"/>{notice}</p>}{error && <div role="alert" className={styles.error}>{error}</div>}{loading ? <div className={styles.skeleton} role="status"><span className={styles.skeletonMedia}/><span className={styles.skeletonLine}/><span className={styles.skeletonLine}/><p>Hämtar jobb…</p></div> : error && !jobs.length ? null : <JobSwipeDeck searchFilters={showingSaved ? undefined : filters} disabled={undoing} onSeen={onSeen} jobs={jobs} onDecision={(job, decision) => {
        setAiJobId(null);
        return onDecision(job, decision, aiJobId === job.id);
      }} onSave={onSave} savedIds={savedIds} onClearFilters={activeFilters && !showingSaved ? reset : undefined} emptyTitle={hasMore ? "Fler jobb finns att upptäcka" : showingSaved ? "Inga sparade jobb ännu" : activeFilters ? "Inga jobb matchar dina filter" : "Du har upptäckt alla jobb här"} emptySubtitle={hasMore ? "Välj Visa fler jobb för att fortsätta." : showingSaved ? "Tryck på bokmärket på ett jobb som du vill återkomma till." : activeFilters ? "Prova att rensa ett filter för att se fler jobb." : "Nya möjligheter dyker upp löpande. Titta tillbaka snart."} interestedLabel="Intresserad" skipLabel="Inte nu" swipeHint="Tips: använd ← och → på tangentbordet."/>}
      {hasMore && !loading && <button type="button" className={styles.secondaryButton} onClick={onLoadMore}>Visa fler jobb</button>}
      {!loading && !error && current && <div className={styles.consent}>
        <p className={styles.infoNotice}><UiIcon name="shield" width="18" height="18"/><span>{cvCompleted && <><strong>Intresserad skickar din ansökan.</strong> </>}Den delar ditt CV och praktiska uppgifter med företaget. <Link href={`/applications/preview?job=${encodeURIComponent(current.id)}`}>Förhandsvisa och välj extra uppgifter</Link>{cvCompleted && <> · <Link href="/privacy#profile-data">Så används ditt CV</Link></>}</span></p>
        <CandidateRecruitmentNotice key={current.id} jobId={current.id} />
        {cvCompleted && <ApplicationAiPreference checked={aiJobId === current.id} onChange={checked => setAiJobId(checked ? current.id : null)} />}
      </div>}
      {!showingSaved && <p className={styles.orderNote}>Ovisade jobb visas först. Dina jobbönskemål och ort påverkar ordningen, med variation mellan företag. Vi sparar privat vilka kort du sett. Sparade jobb finns kvar separat.</p>}
    </section><aside className={styles.sidebar} aria-label="Jobbinformation och sparade jobb">
      {current && <section className={styles.sideCard}><h2>Om det här jobbet</h2>{facts.length > 0 && <dl className={styles.facts}>{facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
        {current.discovery && <div className={styles.reasonBox}><p className={styles.reasonHead}><UiIcon name="check" width="16" height="16"/>{reasons.length ? "Därför passar det dig" : "Ett jobb att upptäcka"}</p><p>{reasons.length ? reasons.join(" · ") : "Inga angivna önskemål behöver matcha för att du ska kunna söka."}</p></div>}
        {!current.discovery && current.description && <p className={styles.description}>{current.description}</p>}
        <Link href={`/jobb/${encodeURIComponent(current.id)}`} className={styles.textLink}>Läs hela annonsen <UiIcon name="chevron-right" width="16" height="16"/></Link></section>}
      <section className={styles.sideCard}><div className={styles.sideHead}><h2>Sparat för senare</h2>{savedJobs.length > 0 && <Link href={savedHref} className={styles.textLink}>Visa alla</Link>}</div>{savedJobs.length ? <div className={styles.savedList}>{savedJobs.slice(0,3).map(job => <Link href={`/jobb/${encodeURIComponent(job.id)}`} key={job.id}><span className={styles.companyAvatar} aria-hidden="true">{(job.company_name || job.title || "J").trim().charAt(0).toUpperCase()}</span><span><strong>{job.title}</strong><small>{[job.company_name, jobCities(job)].filter(Boolean).join(" · ")}</small></span></Link>)}</div> : <p className={styles.savedEmpty}>Spara ett jobb med bokmärket så hittar du det här.</p>}</section>
    </aside></div>
    {filtersOpen && <JobSearchDialog key={JSON.stringify(filters)} initialValues={filters} options={options} onApply={onFiltersChange} onClose={() => setFiltersOpen(false)}/>}
  </main>;
}
