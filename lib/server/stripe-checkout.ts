import "server-only";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { isUuid } from "../privacy-cases";
import { stripeCheckoutUrl, stripeLiveCheckoutVisible, stripeTestCheckoutVisible, type StripeCheckoutMode } from "../stripe-checkout";
import { PRODUCTION_SUPABASE_URL } from "../launch-mode";
import { COMPANY_ROUTES } from "../company-navigation";

type Action = "reserve" | "attach" | "expire" | "settle";
type CheckoutState = { paid: true } | { attempt: string; reservedAt: string; session: string | null; amount: number };
const headers = { "Cache-Control": "private, no-store", "Referrer-Policy": "no-referrer" };
const productionOrigin = "https://matchnwork.se";
const devOrigin = "https://youth-job-mvp-dev.vercel.app";
const invoiceCheckoutPurpose = "matchnwork_hire_invoice";
const liveUnavailable = "Kortbetalning är inte tillgänglig just nu.";
const testUnavailable = "Stripe-testet är inte aktiverat.";
const fail = (status: number, message: string) => Response.json({ error: message }, { status, headers });

function checkoutServices(request: Request, mode: StripeCheckoutMode, starting = false) {
  const live = mode === "live";
  const secret = live ? process.env.STRIPE_LIVE_SECRET_KEY : process.env.STRIPE_TEST_SECRET_KEY;
  const webhookSecret = live ? process.env.STRIPE_LIVE_WEBHOOK_SECRET : process.env.STRIPE_TEST_WEBHOOK_SECRET;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const validKey = live ? /^(?:sk|rk)_live_/.test(secret ?? "") : secret?.startsWith("sk_test_");
  const environmentAllowed = live
    ? new URL(request.url).origin === productionOrigin && url?.replace(/\/$/, "") === PRODUCTION_SUPABASE_URL
      && (!starting || stripeLiveCheckoutVisible())
    : stripeTestCheckoutVisible();
  if (!environmentAllowed || !validKey || !secret || !webhookSecret?.startsWith("whsec_") || !url || !key || !serviceRole) return null;
  const auth = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };
  return {
    mode,
    stripe: new Stripe(secret, { timeout: 8000, maxNetworkRetries: 1 }),
    webhookSecret,
    user: createClient(url, key, { auth }),
    db: createClient(url, serviceRole, { auth }),
  };
}
type Services = NonNullable<ReturnType<typeof checkoutServices>>;

async function change(services: Services, action: Action, invoice: string, params: { company?: string; attempt?: string; session?: string; amount?: number }) {
  const { data, error } = await services.db.rpc(services.mode === "live" ? "hire_bank_stripe_checkout" : "hire_test_stripe_checkout", {
    p_action: action, p_invoice: invoice, p_company: params.company ?? null, p_attempt: params.attempt ?? null,
    p_session: params.session ?? null, p_amount: params.amount ?? null,
  }).abortSignal(AbortSignal.timeout(8000));
  if (error) throw new Error("Database checkout operation failed");
  return data;
}

function paymentBinding(session: Stripe.Checkout.Session, mode: StripeCheckoutMode) {
  const invoice = session.client_reference_id;
  const attempt = session.metadata?.attempt;
  const amount = session.amount_total;
  if (session.livemode !== (mode === "live") || session.mode !== "payment" || session.currency !== "sek" ||
    (mode === "live" && session.metadata?.purpose !== invoiceCheckoutPurpose) ||
    !session.id.startsWith(`cs_${mode}_`) || !invoice || !isUuid(invoice) || !attempt || !isUuid(attempt) ||
    typeof amount !== "number" || !Number.isSafeInteger(amount) || amount <= 0) return null;
  return { invoice, attempt, amount, session: session.id };
}

async function reserve(services: Services, invoice: string, company: string): Promise<CheckoutState | null> {
  const data = await change(services, "reserve", invoice, { company });
  if (!data || data.paid === true) return data;
  if (!isUuid(data.attempt) || !Number.isFinite(Date.parse(data.reservedAt)) || !Number.isSafeInteger(data.amount) ||
    data.amount <= 0 || (data.session !== null && (!/^cs_(?:test|live)_[A-Za-z0-9]+$/.test(data.session) || !data.session.startsWith(`cs_${services.mode}_`)))) throw new Error("Invalid invoice reservation");
  return data;
}

export async function startStripeCheckout(request: Request, mode: StripeCheckoutMode) {
  const services = checkoutServices(request, mode, true);
  const live = mode === "live";
  if (!services) return fail(404, live ? liveUnavailable : testUnavailable);
  const invoiceUrl = new URL(COMPANY_ROUTES.invoices, live ? productionOrigin : devOrigin);
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
    (request.headers.has("origin") && request.headers.get("origin") !== new URL(request.url).origin)) return fail(403, "Begäran kunde inte godkännas.");
  const token = /^Bearer ([^\s]{1,16384})$/i.exec(request.headers.get("authorization") ?? "")?.[1];
  if (!token) return fail(401, "Logga in igen för att fortsätta.");
  const invoice = new URL(request.url).searchParams.get("invoice");
  if (!invoice || !isUuid(invoice)) return fail(400, "Fakturan kunde inte identifieras.");

  try {
    const { data, error } = await services.user.auth.getUser(token);
    if (error || !data.user || (live && (!data.user.email_confirmed_at || data.user.is_anonymous))) return fail(401, "Logga in igen för att fortsätta.");
    const company = data.user.id;
    for (let round = 0; round < 2; round++) {
      const state = await reserve(services, invoice, company);
      if (!state) return fail(404, "Den här fakturan är inte tillgänglig för betalning.");
      if ("paid" in state) return Response.json({ paid: true }, { headers });
      if (!state.session && Date.now() - Date.parse(state.reservedAt) >= 23 * 3600 * 1000) {
        return fail(409, "Det tidigare försöket behöver kontrolleras av MatchnWork.");
      }
      const session = state.session ? await services.stripe.checkout.sessions.retrieve(state.session) :
        await services.stripe.checkout.sessions.create({
          mode: "payment", allowed_payment_method_types: ["card"], client_reference_id: invoice,
          metadata: live ? { attempt: state.attempt, purpose: invoiceCheckoutPurpose } : { attempt: state.attempt },
          line_items: [{ quantity: 1, price_data: { currency: "sek", unit_amount: state.amount, product_data: { name: live ? "MatchnWork anställningsavgift" : "MatchnWork testfaktura" } } }],
          success_url: invoiceUrl.href, cancel_url: invoiceUrl.href,
        }, { idempotencyKey: state.attempt });
      const binding = paymentBinding(session, mode);
      if (!binding || binding.invoice !== invoice || binding.attempt !== state.attempt || binding.amount !== state.amount) throw new Error("Checkout binding mismatch");
      if (session.status === "expired") {
        if (!await change(services, "expire", invoice, binding)) throw new Error("Checkout expiration not confirmed");
        continue;
      }
      if (session.status === "complete" && session.payment_status === "paid") {
        if (!await change(services, "settle", invoice, binding)) throw new Error("Settlement not confirmed");
        return Response.json({ paid: true }, { headers });
      }
      if (session.status !== "open") return fail(409, "Stripe behandlar den befintliga betalningen. Försök igen senare.");
      const url = stripeCheckoutUrl(session.url, binding.session, mode);
      if (!url) return fail(503, "Stripe returnerade ingen godkänd betalningssida. Försök igen senare.");
      const attached = await change(services, "attach", invoice, binding);
      if (attached?.paid) return Response.json({ paid: true }, { headers });
      if (attached?.ok) return Response.json({ url }, { headers });
      return fail(409, "Fakturan kunde inte öppnas för betalning.");
    }
    return fail(409, "Betalningen behöver hämtas på nytt. Försök igen.");
  } catch {
    return fail(503, "Stripe kunde inte bekräfta betalningssidan. Försök igen för att kontrollera samma betalning.");
  }
}

async function webhookPayload(request: Request): Promise<Buffer> {
  if (!request.body) throw new Error("Missing Stripe body");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const result = await reader.read();
      if (result.done) return Buffer.concat(chunks, size);
      size += result.value.length;
      if (size > 128 * 1024) throw new Error("Oversized Stripe body");
      chunks.push(result.value);
    }
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export async function handleStripeWebhook(request: Request, mode: StripeCheckoutMode) {
  // Process payments from already issued sessions even when opening new Checkout
  // sessions is disabled in production.
  const services = checkoutServices(request, mode);
  const live = mode === "live";
  if (!services) return fail(404, live ? liveUnavailable : testUnavailable);
  const signature = request.headers.get("stripe-signature");
  if (!signature || signature.length > 4096) return fail(400, "Ogiltig Stripe-signatur.");
  let event: Stripe.Event;
  try {
    event = services.stripe.webhooks.constructEvent(await webhookPayload(request), signature, services.webhookSecret);
  } catch {
    return fail(400, "Ogiltig Stripe-signatur.");
  }
  if (live && event.livemode && event.id === "evt_matchnwork_configuration_probe"
    && String(event.type) === "matchnwork.configuration_probe") {
    try {
      const result = await services.stripe.checkout.sessions.list({ limit: 1 });
      if (result.data.some(session => !session.livemode)) return fail(503, liveUnavailable);
      return new Response(null, { status: 204, headers });
    } catch {
      return fail(503, "Stripe-nyckeln kunde inte verifieras.");
    }
  }
  if (event.livemode !== live || !["checkout.session.completed", "checkout.session.expired"].includes(event.type)) return new Response(null, { status: 204, headers });
  const object = event.data.object;
  if (object.object !== "checkout.session" || !object.id.startsWith(`cs_${mode}_`) ||
    (live && object.metadata?.purpose !== invoiceCheckoutPurpose)) return new Response(null, { status: 204, headers });
  try {
    const session = await services.stripe.checkout.sessions.retrieve(object.id);
    const binding = paymentBinding(session, mode);
    if (binding && session.status === "complete" && session.payment_status === "paid") {
      const settled = await change(services, "settle", binding.invoice, binding);
      if (live && !settled) return fail(503, "Avstämningen kunde inte bekräftas.");
    } else if (binding && session.status === "expired") {
      await change(services, "expire", binding.invoice, binding);
    }
    return new Response(null, { status: 204, headers });
  } catch {
    return fail(503, "Avstämningen kunde inte slutföras ännu.");
  }
}
