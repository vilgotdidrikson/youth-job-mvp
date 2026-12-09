"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { getHireTestOffer, invoiceAmount, listHireInvoices, recordHireInvoicePayment, type HireBankInvoice, type HireTestInvoice } from "@/lib/hire-test-invoices";
import { isInvoicePilotDev } from "@/lib/invoice-pilot";
import styles from "./company-billing-settings.module.css";
import { stripeCheckoutUrl, stripeLiveCheckoutVisible, stripeTestCheckoutVisible } from "@/lib/stripe-checkout";
import { UiIcon } from "@/components/ui-icon";
import { getSupabaseClient } from "@/lib/supabase";

type Invoice = HireTestInvoice | HireBankInvoice;
const deliveryLabels: Record<NonNullable<HireTestInvoice["mail_state"]>, string> = {
  pending: "Väntar på utskick",
  sending: "Utskick pågår",
  sent: "Skickat",
  review: "Behöver följas upp",
  cancelled: "Stoppat för rättelse",
  not_queued: "Utskick saknas",
  test_recipient_mismatch: "Adressen matchar inte devs godkända testinkorg",
};

async function download(invoice: Invoice) {
  const [{ pdf }, { HireTestInvoicePdf }, { downloadPdfFile }] = await Promise.all([
    import("@react-pdf/renderer"), import("@/lib/hire-test-invoice-pdf"), import("@/lib/cv-pdf"),
  ]);
  const blob = await pdf(<HireTestInvoicePdf invoice={invoice} amount={invoiceAmount(invoice.amount_ore)} />).toBlob();
  const number = "invoice_number" in invoice ? invoice.invoice_number : `TEST-${invoice.id}`;
  downloadPdfFile(new File([blob], `${number}.pdf`, { type: "application/pdf" }));
}

function InvoiceRow({ invoice, admin, onPaid, stripeUser }: { invoice: Invoice; admin: boolean; onPaid: () => void; stripeUser?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lock = useRef(false);
  const run = async (action: () => Promise<void>) => {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");
    try { await action(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Åtgärden kunde inte slutföras."); }
    finally { lock.current = false; setBusy(false); }
  };
  const bank = "invoice_number" in invoice ? invoice : null;
  const checkout = () => void run(async () => {
    const auth = getSupabaseClient().auth;
    const current = await auth.getSession();
    const session = current.data.session;
    if (!stripeUser || current.error || session?.user.id !== stripeUser) throw new Error("Logga in igen för att fortsätta.");
    const mode = bank ? "live" : "test";
    const response = await fetch(`/api/company/stripe-${mode}-checkout?invoice=${encodeURIComponent(invoice.id)}`, {
      method: "POST", cache: "no-store", credentials: "omit", redirect: "error",
      headers: { Authorization: `Bearer ${session.access_token}` }, signal: AbortSignal.timeout(25000),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(typeof result?.error === "string" ? result.error : "Stripe kunde inte öppnas.");
    const latest = await auth.getSession();
    if (latest.error || latest.data.session?.user.id !== stripeUser) throw new Error("Kontot har ändrats. Öppna fakturan igen.");
    if (result?.paid === true) { onPaid(); return; }
    const url = stripeCheckoutUrl(result?.url, undefined, mode);
    if (!url) throw new Error("Stripe kunde inte öppnas.");
    window.location.assign(url);
  });
  const settle = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const amountOre = Number(fields.get("amount")) * 100;
    const reference = String(fields.get("reference")).trim().toUpperCase();
    void run(async () => {
      await recordHireInvoicePayment(invoice.id, amountOre, reference, bank !== null);
      onPaid();
    });
  };
  const payable = !invoice.held_at && !invoice.paid_at;
  const invoiceNumber = bank?.invoice_number ?? `TEST-${invoice.id}`;
  const pdfLabel = bank ? "Ladda ner faktura (PDF)" : "Ladda ner testfaktura (PDF)";
  const downloadPdf = () => void run(() => download(invoice));
  return <li>
    <div className={styles.invoiceHeader}>
      <div>
        <h3>{bank ? "Faktura" : "Testfaktura"} · {invoice.buyer_name}</h3>
        <p>{invoiceNumber}</p>
      </div>
      <strong>{invoiceAmount(invoice.amount_ore)}</strong>
    </div>
    <div className={styles.invoiceMetadata}>
      <span>{invoice.held_at ? "Pausad för rättelse" : invoice.paid_at ? "Betalning avstämd" : bank ? "Att betala" : "Väntar på testbetalning"}</span>
      <span>{bank ? "Förfallodatum" : "Simulerat förfallodatum"} {invoice.due_on}</span>
    </div>
    {!admin && payable && <div className={styles.paymentOptions} aria-label="Betalningsalternativ">
      {stripeUser && <section>
        <UiIcon name="card" width="21" />
        <h4>{bank ? "Kortbetalning" : "Testa kortbetalning"}</h4>
        <p>{bank ? "Betala säkert via Stripe. Betalningen stäms av automatiskt." : "Prova Checkout i Stripes testmiljö."}</p>
        <button className="cta-btn" type="button" onClick={checkout} disabled={busy}>{bank ? "Betala med kort" : "Testbetala med Stripe"}</button>
      </section>}
      <section>
        <UiIcon name="file" width="21" />
        <h4>{bank ? "Faktura via bankgiro" : "Testa fakturavägen"}</h4>
        <p>{bank ? "Betalningsuppgifter och referens finns i PDF-fakturan." : "Ladda ner PDF:en och granska fakturan. Använd aldrig testfakturan för en bankbetalning."}</p>
        <button className="secondary-btn" type="button" disabled={busy} onClick={downloadPdf}>{pdfLabel}</button>
      </section>
    </div>}
    {!admin && payable && bank && stripeUser && <p className={styles.invoiceNote}>Har du redan betalat via bankgiro? Vänta tills betalningen har stämts av.</p>}
    {(admin || !payable) && <button className="secondary-btn" type="button" disabled={busy} onClick={downloadPdf}>{pdfLabel}</button>}
    {invoice.mail_state && <details className={styles.invoiceDelivery}>
      <summary>Fakturamejl · {deliveryLabels[invoice.mail_state]}</summary>
      {invoice.invoice_email && <p>{invoice.invoice_email}</p>}
      <p>Utfärdad {invoice.issued_on}</p>
    </details>}
    {admin && !invoice.held_at && !invoice.paid_at && <form onSubmit={settle}>
      <div className={styles.fields}>
        <label className={styles.field}>{bank ? "Inbetalt belopp (kr)" : "Simulerat belopp (kr)"}<input name="amount" type="number" min="1" max="1000" step="1" required disabled={busy}/></label>
        <label className={styles.field}>{bank ? "Bankens transaktionsreferens" : "Fiktiv referens"}<input name="reference" placeholder={bank ? undefined : "TEST-001"} maxLength={bank ? 60 : 40} required disabled={busy}/></label>
      </div>
      <button className="secondary-btn" type="submit" disabled={busy}>{bank ? "Stäm av bankbetalning" : "Stäm av testbetalning"}</button>
    </form>}
    {error && <p role="alert" className={styles.error}>{error}</p>}
  </li>;
}

function HireInvoices({ admin = false, live, showEmpty = false, stripeUser, employment }: { admin?: boolean; live: boolean; showEmpty?: boolean; stripeUser?: string; employment?: string }) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [available, setAvailable] = useState(showEmpty || admin);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const reload = () => { setLoading(true); setRefresh(value => value + 1); };
  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]);
    const load = async () => {
      try {
        const enabled = live || showEmpty || admin || Boolean(await getHireTestOffer(signal));
        if (controller.signal.aborted) return;
        if (!live) setAvailable(enabled);
        if (!enabled) return;
        let rows = await listHireInvoices(admin, signal, live);
        if (employment && !live && !rows.some(invoice => invoice.match_id === employment)) {
          rows = await listHireInvoices(admin, signal, true);
        }
        if (!controller.signal.aborted) { setInvoices(rows); setError(""); if (live) setAvailable(admin || showEmpty || rows.length > 0); }
      } catch {
        if (!controller.signal.aborted) {
          setAvailable(true);
          setError("Fakturorna kunde inte hämtas. Försök igen.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };
    void load();
    return () => controller.abort();
  }, [admin, employment, live, refresh, showEmpty]);
  if (!available) return null;
  const displayed = employment ? invoices.filter(invoice => invoice.match_id === employment) : invoices;
  const bankInvoice = live || (employment && displayed.some(invoice => "invoice_number" in invoice));
  const title = employment ? bankInvoice ? "Rekryteringsavgift" : "Testa betalning" : live ? admin ? "Bankgirofakturor" : "Fakturor" : "Testfakturor";
  return <section className={styles.card} aria-label={title}>
    {employment && <Link className={styles.invoiceBack} href="/profile?tab=invoices">Alla fakturor</Link>}
    <h2>{title}</h2>
    {!bankInvoice && <p className={styles.intro}>Använd bara testuppgifter här. Testbetalningar drar inga riktiga pengar.</p>}
    {loading ? <p role="status">Hämtar fakturor…</p> : error ? <p className={styles.error} role="alert">{error}</p> : displayed.length ?
      <ul className={styles.invoiceList}>{displayed.map(invoice => <InvoiceRow key={invoice.id} invoice={invoice} admin={admin} onPaid={reload} stripeUser={!live && "invoice_number" in invoice ? undefined : stripeUser}/>)}</ul> : <p>{employment ? "Ingen utfärdad faktura hittades för den här anställningen." : live ? "Inga utfärdade fakturor ännu." : "En testfaktura visas här när kandidaten bekräftar en anställning som registrerats med testvillkoren."}</p>}
    <button className="secondary-btn" type="button" disabled={loading} onClick={reload}>Uppdatera fakturor</button>
  </section>;
}

export function HireTestInvoices({ admin, companyView = false, userId, employment }: { admin?: boolean; companyView?: boolean; userId?: string; employment?: string }) {
  const dev = isInvoicePilotDev();
  const testUser = companyView && !admin && stripeTestCheckoutVisible() ? userId : undefined;
  const liveUser = companyView && !admin && stripeLiveCheckoutVisible() ? userId : undefined;
  if (companyView && employment) {
    return <HireInvoices key={employment} live={!dev} showEmpty stripeUser={dev ? testUser : liveUser} employment={employment} />;
  }
  return <><HireInvoices admin={admin} live={false} showEmpty={companyView && dev} stripeUser={testUser} /><HireInvoices admin={admin} live showEmpty={companyView && !dev} stripeUser={liveUser} /></>;
}
