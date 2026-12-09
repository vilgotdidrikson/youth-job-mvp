"use client";
import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ModalDialog } from "@/components/modal-dialog";
import { getRecruitmentRecords, recruitmentAction, RecruitmentConflictError } from "@/lib/recruitment";
import { REGISTER_EMPLOYMENT, employmentPresentation, employmentSnapshot, experiencePeriod, type RecruitmentRecord } from "@/lib/recruitment-types";
import { subscribeVisibleRefresh } from "@/lib/visible-refresh";
import { CURRENT_COMPANY_OFFER, HIRE_LAUNCH_PRICE, HIRE_TEST_TERMS } from "@/lib/current-offer";
import { invoiceAmount, getHireBankInvoiceOffer, getHireTestOffer, getRecruitmentInvoiceStatus, type HireBankInvoiceOffer, type RecruitmentInvoiceStatus } from "@/lib/hire-test-invoices";
import { isInvoicePilotDev } from "@/lib/invoice-pilot";
import { UiIcon } from "@/components/ui-icon";
import styles from "./recruitment.module.css";

type InvoiceOffer = typeof HIRE_TEST_TERMS | HireBankInvoiceOffer | "loading" | "error" | null;

type EmploymentResult = "registered" | "approved" | "disputed";
type PanelProps = {
  matchId?: string;
  jobId?: string;
  company?: boolean;
  compact?: boolean;
  openReview?: boolean;
  onChanged?: () => void;
};

function EmploymentForm({ item, company, onClose, onSaved, onComplete, invoiceOffer = null, onRetryInvoiceOffer }: {
  item: RecruitmentRecord;
  company: boolean;
  onClose: () => void;
  onSaved: () => Promise<void>;
  onComplete: (result: EmploymentResult) => void;
  invoiceOffer?: InvoiceOffer;
  onRetryInvoiceOffer?: () => void;
}) {
  const [role, setRole] = useState(item.employment?.role_name ?? item.job_title);
  const [start, setStart] = useState(item.employment?.start_date ?? "");
  const [show, setShow] = useState(item.employment?.show_on_profile ?? false);
  const [cv, setCv] = useState(item.employment?.include_in_cv ?? false);
  const [expected] = useState(() => employmentSnapshot(item.employment));
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  const [reload, setReload] = useState(false);
  const [acceptedOffer, setAcceptedOffer] = useState<string | null>(null);
  const lock = useRef(false);
  const hintId = useId();
  const approved = expected?.response === "approved";
  const testInvoice = invoiceOffer === HIRE_TEST_TERMS;
  const bankInvoice = invoiceOffer && typeof invoiceOffer === "object" ? invoiceOffer : null;
  const offerId = testInvoice ? HIRE_TEST_TERMS : bankInvoice?.acceptance ?? null;
  const termsAccepted = offerId !== null && acceptedOffer === offerId;
  const invoiceUnavailable = invoiceOffer === "loading" || invoiceOffer === "error" || ((testInvoice || bankInvoice !== null) && !termsAccepted);
  const reloadLatest = async () => {
    if (lock.current) return;
    lock.current = true; setBusy(true); setError("");
    try { await onSaved(); onClose(); }
    catch { setError("Kunde inte hämta senaste uppgifterna. Försök igen."); }
    finally { lock.current = false; setBusy(false); }
  };
  const submit = async (event: FormEvent, response: "approved" | "disputed" = "approved") => {
    event.preventDefault(); if (lock.current || reload || invoiceUnavailable) return;
    lock.current = true; setBusy(true); setError("");
    let saved = false;
    try {
      await recruitmentAction(company ? "register" : "respond", item.match_id, {
        expected_employment: expected,
        ...(company ? { role_name: role.trim(), start_date: start || null } : { response, show_on_profile: show, include_in_cv: cv }),
        ...(testInvoice ? { test_invoice_terms: HIRE_TEST_TERMS } : {}),
        ...(bankInvoice ? { bank_invoice_terms: bankInvoice.acceptance } : {}),
      });
      saved = true;
      await onSaved();
      onClose();
      if (company) onComplete("registered");
      else if (!approved || response === "disputed") onComplete(response);
    } catch (reason) {
      if (saved) { setReload(true); setError("Uppgifterna är sparade, men den senaste statusen kunde inte hämtas. Hämta uppgifterna igen."); }
      else { setReload(reason instanceof RecruitmentConflictError); setError(reason instanceof Error ? reason.message : "Kunde inte spara."); }
    } finally { lock.current = false; setBusy(false); }
  };
  const heading = company ? expected ? "Rätta anställningsuppgifterna" : REGISTER_EMPLOYMENT : approved ? "Synlighet och CV" : "Granska din anställning";
  return <ModalDialog labelledBy={`${hintId}-heading`} onClose={onClose} busy={busy} className={styles.dialog}><form onSubmit={submit}>
    <div className={styles.dialogIntro}>
      <span className={styles.employmentIcon}><UiIcon name="briefcase" width="21" /></span>
      <h2 id={`${hintId}-heading`}>{heading}</h2>
      <p>{company ? `${item.youth_name} · ${item.job_title}` : <strong>{expected?.role_name} · {item.employment?.company_name}</strong>}</p>
    </div>
    {company ? <>
      <p>{expected ? "Kandidaten får granska de uppdaterade uppgifterna." : "Registrera när ni har kommit överens om jobbet. Kandidaten får en notis och bekräftar anställningen."}</p>
      <div className={styles.employmentFields}>
        <label>Befattning<input required maxLength={120} disabled={reload} value={role} onChange={event => setRole(event.target.value)} /></label>
        {expected?.start_date && <label>Första arbetsdag <span>(valfritt)</span><input type="date" min="2000-01-01" disabled={reload} value={start} onChange={event => setStart(event.target.value)} /></label>}
      </div>
      {invoiceOffer === "loading" && <p role="status">Hämtar pris och villkor…</p>}
      {invoiceOffer === "error" && <div><p role="alert">Pris och villkor kunde inte hämtas.</p><button type="button" className="secondary-btn" onClick={onRetryInvoiceOffer}>Försök igen</button></div>}
      {invoiceOffer === null && !expected && <p className={styles.offer}>{isInvoicePilotDev() ? "Testfakturor skapas med företagskontot från Testa fakturaflödet i admin." : CURRENT_COMPANY_OFFER.registration}</p>}
      {testInvoice && <div className={styles.offer}>
        <strong>Testfaktura · {HIRE_LAUNCH_PRICE}</strong>
        <p>En testfaktura skapas när kandidaten bekräftar. Då kan du prova kortbetalning och ladda ner en faktura.</p>
        <label className={styles.checkbox}><input type="checkbox" checked={termsAccepted} onChange={event => setAcceptedOffer(event.target.checked ? offerId : null)} />Jag godkänner att en testfaktura skapas vid bekräftad anställning.</label>
      </div>}
      {bankInvoice && <div className={styles.offer}>
        <strong>Rekryteringsavgift · {invoiceAmount(bankInvoice.amount_ore)}</strong>
        <p>{bankInvoice.seller} utfärdar och mejlar fakturan när kandidaten bekräftar. Betalningsfristen är 30 dagar.</p>
        <details><summary>Betalningsvillkor</summary><p className={styles.terms}>{bankInvoice.terms}</p></details>
        <label className={styles.checkbox}><input type="checkbox" checked={termsAccepted} onChange={event => setAcceptedOffer(event.target.checked ? offerId : null)} />Jag får företräda företaget och godkänner avgiften och betalningsvillkoren.</label>
      </div>}
    </> : <>
      {expected?.start_date && <p>Första arbetsdag {expected.start_date}</p>}
      <p>{approved ? "Du väljer var erfarenheten visas." : "Arbetsgivaren har registrerat anställningen. Bekräfta om uppgifterna stämmer, eller be om en rättelse."}</p>
      <fieldset className={styles.visibility}>
        <legend>Visa erfarenheten där du vill <span>(valfritt)</span></legend>
        <label className={styles.checkbox}><input type="checkbox" disabled={reload} checked={show} onChange={event => setShow(event.target.checked)} />Visa erfarenheten på min profil</label>
        <label className={styles.checkbox}><input type="checkbox" disabled={reload} checked={cv} onChange={event => setCv(event.target.checked)} />Ta med erfarenheten i mitt MatchnWork-CV och nästa PDF</label>
      </fieldset>
    </>}
    {error && <p role="alert" className={styles.error}>{error}</p>}<div className={styles.actions}>
      {reload ? <button type="button" className="cta-btn" disabled={busy} onClick={() => void reloadLatest()}>{busy ? "Hämtar…" : "Hämta senaste uppgifter"}</button> : <>
        <button type="submit" className="cta-btn" disabled={busy || invoiceUnavailable || (company && !role.trim())}>{busy ? "Sparar…" : company ? expected ? "Skicka rättelse" : "Registrera anställning" : approved ? "Spara synlighet och CV" : "Bekräfta anställningen"}</button>
        {!company && <button type="button" className="secondary-btn" disabled={busy} onClick={event => void submit(event, "disputed")}>{approved ? "Begär rättelse av anställningen" : "Uppgifterna behöver rättas"}</button>}
      </>}
      <button type="button" className="secondary-btn" disabled={busy} onClick={onClose}>Avbryt</button>
    </div>
  </form></ModalDialog>;
}

const invoiceStatusText: Record<RecruitmentInvoiceStatus, string> = {
  none: isInvoicePilotDev() ? "Ingen testfaktura skapades. Använd en ny anställning från Testa fakturaflödet i admin." : "Ingen avgift registrerades för den här anställningen.",
  pending: "Betalning blir tillgänglig när kandidaten bekräftar.",
  issued: "Betalningen finns under Fakturor.",
  held: "Fakturan behöver följas upp.",
  paid: "Betalningen är avstämd.",
};

function EmploymentInvoiceStatus({ matchId, compact }: { matchId: string; compact: boolean }) {
  const [status, setStatus] = useState<RecruitmentInvoiceStatus | "error" | null>(null);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    void getRecruitmentInvoiceStatus(matchId, controller.signal).then(
      value => { if (!controller.signal.aborted) setStatus(value); },
      () => { if (!controller.signal.aborted) setStatus("error"); },
    );
    return () => controller.abort();
  }, [matchId, retry]);

  const message = status === null ? "Hämtar fakturastatus…" : status === "error" ? "Fakturastatusen kunde inte hämtas." : invoiceStatusText[status];
  return <div className={styles.invoiceStatus}>
    {compact ? <span role="status">{message}</span> : <p role="status">{message}</p>}
    {status === "error" && <button type="button" className={styles.textButton} onClick={() => { setStatus(null); setRetry(value => value + 1); }}>Försök igen</button>}
    {(status === "issued" || status === "held" || status === "paid") && <Link className={status === "issued" ? "cta-btn" : "secondary-btn"} href={`/profile?tab=invoices&employment=${encodeURIComponent(matchId)}`}>{status === "issued" ? "Visa betalningsalternativ" : "Visa fakturan"}</Link>}
  </div>;
}

const completionCopy: Record<EmploymentResult, { title: string; description: string }> = {
  registered: { title: "Anställningen skickades", description: "Kandidaten får en notis och kan bekräfta uppgifterna. Om anställningen omfattas av en rekryteringsavgift visas betalningsalternativen här efter bekräftelsen." },
  approved: { title: "Anställningen är bekräftad", description: "Arbetsgivaren har fått besked om att du har bekräftat anställningen." },
  disputed: { title: "Rättelsen har begärts", description: "Arbetsgivaren får en notis och kan skicka uppdaterade uppgifter till dig." },
};

export function RecruitmentPanel(props: PanelProps) {
  return <RecruitmentPanelContent key={`${props.company}:${props.matchId ?? ""}:${props.jobId ?? ""}`} {...props} />;
}

function RecruitmentPanelContent({ matchId, jobId, company = false, compact = false, openReview = false, onChanged }: PanelProps) {
  const [item, setItem] = useState<RecruitmentRecord | null>(null), [error, setError] = useState(""), [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true), [busy, setBusy] = useState(false), [edit, setEdit] = useState(false), [report, setReport] = useState(false), [details, setDetails] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [reviewDismissed, setReviewDismissed] = useState(false);
  const [completion, setCompletion] = useState<EmploymentResult | null>(null);
  const [invoiceOffer, setInvoiceOffer] = useState<InvoiceOffer>("loading");
  const [invoiceOfferAttempt, setInvoiceOfferAttempt] = useState(0);
  const needsInvoiceOffer = edit && company && item !== null && !item.employment;
  useEffect(() => {
    if (!needsInvoiceOffer) return;
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]);
    void getHireTestOffer(signal).then(async test => {
      signal.throwIfAborted();
      return test ?? await getHireBankInvoiceOffer(signal);
    }).then(
      offer => { if (!controller.signal.aborted) setInvoiceOffer(signal.aborted ? "error" : offer); },
      () => { if (!controller.signal.aborted) setInvoiceOffer("error"); },
    );
    return () => controller.abort();
  }, [needsInvoiceOffer, invoiceOfferAttempt]);
  const retryInvoiceOffer = () => {
    setInvoiceOffer("loading");
    setInvoiceOfferAttempt(value => value + 1);
  };
  const closeEmploymentForm = () => {
    setEdit(false);
    if (openReview) setReviewDismissed(true);
    setInvoiceOffer("loading");
  };
  const load = useCallback(async () => {
    const items = await getRecruitmentRecords();
    setItem(items.find(entry => matchId ? entry.match_id === matchId : entry.job_id === jobId) ?? null); setError("");
  }, [matchId, jobId]);
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try { const items = await getRecruitmentRecords(); if (active) { setItem(items.find(entry => matchId ? entry.match_id === matchId : entry.job_id === jobId) ?? null); setError(""); } }
      catch (reason) { if (active) setError(reason instanceof Error ? reason.message : "Kunde inte läsa rekryteringsstatus."); }
      finally { if (active) setLoading(false); }
    };
    void refresh(); const unsubscribe = subscribeVisibleRefresh(refresh);
    window.addEventListener("mnw-recruitment-refresh", refresh);
    return () => { active = false; unsubscribe(); window.removeEventListener("mnw-recruitment-refresh", refresh); };
  }, [matchId, jobId]);
  const action = async (name: string, payload: Record<string, unknown> = {}) => {
    if (!item || busy) return; setBusy(true); setError(""); setNotice("");
    try { await recruitmentAction(name, item.match_id, payload); await load(); onChanged?.(); setNotice(name === "report" ? "Admin har fått ditt ärende. Det verifierar inte anställningen automatiskt." : name === "request" ? "Påminnelsen är skickad till arbetsgivaren." : "Svaret är sparat."); setReport(false); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Kunde inte spara."); }
    finally { setBusy(false); }
  };
  if (loading) return <p className={styles.loading} role="status">Hämtar rekryteringsstatus…</p>;
  if (!item) return error ? <p className={styles.error} role="alert">{error}</p> : null;
  const employment = item.employment;
  const presentation = employmentPresentation(employment, company);
  const eligible = ["matched", "in_contact", "interview", "hired"].includes(item.match_status);
  const requestedRecently = Boolean(item.requested_at && new Date(item.requested_at).getTime() > Date.now() - 7 * 86400000);
  const activeReview = openReview && !reviewDismissed && !company && employment?.response === "pending";
  const canRegister = company && eligible && !employment;
  const needsReview = employment && employment.response !== "approved" && (employment.response === "disputed" || !company);
  const panelId = `recruitment-${item.match_id}`;
  if (compact && !eligible && !employment) return null;
  return <section className={`${styles.panel} ${compact ? styles.compact : ""}`} aria-label="Anställning">
    {compact && <div className={styles.compactHeader}>
      <span className={styles.employmentIcon}><UiIcon name="briefcase" width="19" /></span>
      <div className={styles.compactSummary}>
        <strong>{employment ? presentation.title : "Anställning"}</strong>
        {employment && <span>{employment.role_name}</span>}
      </div>
      {company && employment && <EmploymentInvoiceStatus key={employment.response} matchId={item.match_id} compact />}
      {(needsReview || canRegister) && <button type="button" className="cta-btn" onClick={() => setEdit(true)}>{canRegister ? REGISTER_EMPLOYMENT : presentation.action}</button>}
      <button type="button" className={styles.textButton} aria-expanded={expanded} aria-controls={panelId} onClick={() => setExpanded(current => !current)}>{expanded ? "Dölj detaljer" : "Visa detaljer"}</button>
    </div>}
    <div id={panelId} hidden={compact && !expanded} className={compact ? styles.compactBody : undefined}><h3>{presentation.title}</h3>
    {employment && <p>{employment.role_name} · {employment.company_name}{employment.start_date && <><br />{experiencePeriod(employment.start_date)}</>}</p>}
    <p>{presentation.description}</p>
    {!compact && company && employment && <EmploymentInvoiceStatus key={employment.response} matchId={item.match_id} compact={false}/>}
    {eligible && <div className={styles.actions}>{company ? <>
      {employment?.response !== "approved" && (!compact || (!canRegister && !needsReview)) && <button type="button" className="secondary-btn" onClick={() => setEdit(true)}>{presentation.action}</button>}
      {!employment && (item.requested_at || item.reminder_sent_at) && item.review_state !== "resolved" && <><button type="button" className="secondary-btn" disabled={busy} onClick={() => void action("company_reply", { reply: "ongoing" })}>Rekryteringen pågår</button><button type="button" className="secondary-btn" disabled={busy} onClick={() => void action("company_reply", { reply: "no_hire" })}>Ingen anställning avtalad</button></>}
    </> : employment ? (!compact || !needsReview) && <button type="button" className="secondary-btn" onClick={() => setEdit(true)}>{employment.response === "approved" ? "Ändra synlighet och CV" : "Granska uppgifterna"}</button> : <>
      <button type="button" className="secondary-btn" disabled={busy || requestedRecently} onClick={() => void action("request")}>{requestedRecently ? "Påminnelse skickad" : "Be arbetsgivaren registrera anställningen"}</button>
      {item.reported_at && !["resolved", "dismissed"].includes(item.review_state ?? "") ? <p>Admin har fått ditt ärende.</p> : <button type="button" className={styles.textButton} onClick={() => setReport(true)}>Jag har börjat arbeta, men anställningen är inte registrerad</button>}
    </>}</div>}
  </div>{notice && <p role="status" className={styles.notice}>{notice}</p>}{error && <p role="alert" className={styles.error}>{error}</p>}
    {(edit || activeReview) && !completion && <EmploymentForm key={item.match_id} item={item} company={company} invoiceOffer={needsInvoiceOffer ? invoiceOffer : null} onRetryInvoiceOffer={retryInvoiceOffer} onClose={closeEmploymentForm} onComplete={setCompletion} onSaved={async () => { await load(); onChanged?.(); }}/>}
    {completion && <ModalDialog label={completionCopy[completion].title} onClose={() => setCompletion(null)} className={styles.dialog}>
      <div className={styles.dialogIntro}>
        <span className={styles.employmentIcon}><UiIcon name="briefcase" width="21" /></span>
        <h2>{completionCopy[completion].title}</h2>
        <p>{item.job_title}</p>
      </div>
      <p>{completionCopy[completion].description}</p>
      <div className={styles.actions}><button type="button" className="cta-btn" onClick={() => setCompletion(null)}>Klart</button></div>
    </ModalDialog>}
    {report && <ModalDialog label="Kontakta admin om anställningen" onClose={() => setReport(false)} busy={busy} className={styles.dialog}><h2>Anställningen är inte registrerad</h2><p>Beskriv när du började och vad ni kommit överens om. Ärendet är privat för dig och admin. Ingen avgift eller begränsning skapas automatiskt.</p><label>Vad har hänt?<textarea rows={4} maxLength={2000} value={details} onChange={event => setDetails(event.target.value)}/></label>{error && <p role="alert" className={styles.error}>{error}</p>}<div className={styles.actions}><button type="button" className="cta-btn" disabled={busy || details.trim().length < 10} onClick={() => void action("report", { details })}>{busy ? "Skickar…" : "Skicka till admin"}</button><button type="button" className="secondary-btn" disabled={busy} onClick={() => setReport(false)}>Avbryt</button></div></ModalDialog>}
  </section>;
}
