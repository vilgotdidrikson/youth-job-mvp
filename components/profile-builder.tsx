"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useRequireAuth } from "@/hooks/use-require-auth";
import { useRecruitmentProfile } from "@/hooks/use-recruitment-profile";
import { useCvCompletion } from "@/hooks/use-cv-completion";
import { AuthGateMessage } from "./auth-gate-message";
import { completedProfileSections } from "@/lib/recruitment-profile";
import { PROFILE_JOURNEY, isProfileJourneyStep, profileStepUrl, resumeProfileStep, restoredProfileStep } from "@/lib/profile-journey";
import { ProfileJourneyHeader, ProfileStepComplete } from "./profile-journey";
import { ProfileChat } from "./profile-chat";
import { UiIcon } from "./ui-icon";
import styles from "./recruitment-profile.module.css";

const FIRST_CHOICES = [
  { href: "/youth/cv?return=build&method=upload", icon: "upload", title: "Ladda upp eget CV", description: "Välj ett CV du redan har i PDF-format." },
  { href: "/profile/build?mode=create", icon: "file", title: "Skapa mitt CV", description: "Välj mellan AI-chatt, formulär och fri text." },
] as const;
const CREATION_CHOICES = [
  { href: "/youth/cv?return=build&method=chat", icon: "chat", title: "Skapa med AI-chatt", description: "Berätta om dig i en chatt och få ett CV-utkast." },
  { href: "/youth/cv?return=build&method=form", icon: "file", title: "Fyll i ett formulär", description: "Svara på frågor som AI använder för att skriva ditt CV." },
  { href: "/youth/cv?return=build&method=free", icon: "edit", title: "Skriv själv utan AI", description: "Skriv fritt med en checklista som stöd." },
] as const;

function CvPathPicker({ choosingMethod }: { choosingMethod: boolean }) {
  const [selected, setSelected] = useState("");
  const router = useRouter();
  const options = choosingMethod ? CREATION_CHOICES : FIRST_CHOICES;
  return <form className={styles.pathPicker} onSubmit={event => {
    event.preventDefault();
    if (selected) router.push(selected);
  }}>
    <fieldset className={styles.cvPaths}>
      <legend className="sr-only">{choosingMethod ? "Sätt att skapa CV" : "Välj hur du börjar"}</legend>
      {options.map(({ href, icon, title, description }) => <label key={href}>
        <input type="radio" name="cv-path" value={href} checked={selected === href} onChange={() => setSelected(href)} />
        <span className={styles.pathIcon}><UiIcon name={icon} width="20" /></span>
        <span><strong>{title}</strong><small>{description}</small></span>
      </label>)}
    </fieldset>
    <div className={styles.pathActions}>
      {!choosingMethod && <Link className={styles.buildLater} href="/swipe">Bygg senare</Link>}
      {selected && <button type="submit" className={styles.pathNext} aria-label="Fortsätt"><UiIcon name="arrow" width="22" height="22" /></button>}
    </div>
  </form>;
}

function subscribeResume(listener: () => void) {
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}

export function ProfileBuilder() {
  const {user,profile,status,error}=useRequireAuth();
  const data=useRecruitmentProfile(profile?.role==='youth'?user?.id:undefined);
  const {cvCompleted,cvLoading}=useCvCompletion(user?.id,profile?.role==='youth');
  const query=useSearchParams();
  const storedResume=useSyncExternalStore(subscribeResume,()=>{
    if(!user)return null;
    try{return localStorage.getItem(`mnw-profile-resume:${user.id}`);}catch{return null;}
  },()=>null);
  const resume=restoredProfileStep(storedResume);
  if(status!=='ready')return <AuthGateMessage status={status} error={error}/>;
  if(profile?.role!=='youth')return <main className={styles.page}><Link href="/profile">Till din profil</Link></main>;
  const after=query.get('after');
  if(after==='video')return <main className={styles.page}><h1>Fortsätt bygga din profil</h1><p>Profilvideo används inte längre. Nästa del handlar om vilka jobb du söker.</p><Link className="cta-btn" href={profileStepUrl('preferences')}>Fortsätt till vad jag söker</Link></main>;
  if(isProfileJourneyStep(after))return <main className={styles.page}><ProfileJourneyHeader step={after} done={data.loading||cvLoading?undefined:[...completedProfileSections(data.profile),...(cvCompleted?['cv']:[])]}/><ProfileStepComplete step={after} skipped={query.get('skipped')==='1'}/></main>;
  const loading=data.loading||cvLoading;
  const failure=data.error;
  const saved=[...completedProfileSections(data.profile),...(cvCompleted?['cv']:[])];
  const next=resume??resumeProfileStep(saved);
  const mode=query.get("mode");
  if (!loading && !failure && user && (mode === "chat" || mode === "form")) return <ProfileChat key={user.id} owner={user.id} initialMode={mode} profile={data.profile} version={data.version} />;
  if (!loading && !failure && !cvCompleted) {
    const choosingMethod = mode === "create";
    return <main className={styles.page}>
      {choosingMethod && <Link className={styles.back} href="/profile/build"><UiIcon name="chevron-left" width="18" /> Tillbaka</Link>}
      <header className={`${styles.heading} ${styles.headingCentered}`}>
        <h1>{choosingMethod ? "Skapa mitt CV" : "Bygg din jobbprofil"}</h1>
        <p>{choosingMethod ? "Välj hur du vill skriva ditt CV." : "Börja med ditt CV så att du kan söka jobb."}</p>
      </header>
      <CvPathPicker key={choosingMethod ? "method" : "start"} choosingMethod={choosingMethod} />
    </main>;
  }
  // Kort översikt: rubrik, en rad om vad som krävs och de fem stegen. Bara CV får
  // en etikett ("Krävs"); att övriga steg är valfria sägs en gång i ingressen.
  return <main className={styles.page}><header className={`${styles.heading} ${styles.headingCentered}`}><h1>Komplettera din jobbprofil</h1><p>{saved.length?`${saved.length} av ${PROFILE_JOURNEY.length} steg sparade. Resten är valfritt.`:'Bara CV krävs för att söka jobb. Resten är valfritt och du kan pausa när du vill.'}</p></header>
    {loading?<p role="status">Hämtar sparade uppgifter…</p>:failure?<section className={styles.form}><p role="alert">Kunde inte läsa dina sparade profildelar.</p><button type="button" className="secondary-btn" onClick={()=>{void data.reload();}}>Försök igen</button></section>:<>
      <nav className={styles.buildModes} aria-label="Så vill du bygga profilen"><Link href="/profile/build?mode=chat"><span aria-hidden="true"><UiIcon name="sparkle" width="20"/></span><strong>Bygg med AI-chatt</strong><small>Svara med egna ord</small></Link><Link href="/profile/build?mode=form"><span aria-hidden="true"><UiIcon name="edit" width="20"/></span><strong>Fyll i själv</strong><small>Ett formulär per steg</small></Link></nav>
      <section className={styles.form} aria-label="Profilens steg"><div className={styles.journeyList}>{PROFILE_JOURNEY.map((part,index)=><div key={part.key}><span>{saved.includes(part.key)?<UiIcon name="check" width="16"/>:index+1}</span><div><strong>{part.title}</strong><small>{part.description}</small></div>{saved.includes(part.key)?<em>Sparad</em>:!part.optional&&<em>Krävs</em>}</div>)}</div><footer><Link className="secondary-btn" href="/swipe">Bygg senare</Link><Link className="cta-btn" href={profileStepUrl(next)}>{saved.length?'Fortsätt bygga profil':'Bygg profil'}<UiIcon name="arrow" width="18"/></Link></footer></section>
    </>}
  </main>;
}
