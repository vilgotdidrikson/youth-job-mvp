import { PRODUCTION_SUPABASE_URL } from "./launch-mode";
import { isInvoicePilotDev } from "./invoice-pilot";

export function stripeTestCheckoutVisible() {
  return isInvoicePilotDev() && process.env.NEXT_PUBLIC_STRIPE_TEST_CHECKOUT === "true";
}

export type StripeCheckoutMode = "test" | "live";

export function stripeLiveCheckoutVisible() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "") === PRODUCTION_SUPABASE_URL
    && process.env.NEXT_PUBLIC_STRIPE_LIVE_CHECKOUT === "true";
}

export function stripeCheckoutUrl(value: unknown, expectedSessionId?: string, mode: StripeCheckoutMode = "test"): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.origin !== "https://checkout.stripe.com" || url.username || url.password) return null;
    const sessionId = /^\/(?:[a-z-]+\/)*(cs_(?:test|live)_[A-Za-z0-9]+)$/.exec(url.pathname)?.[1];
    return sessionId?.startsWith(`cs_${mode}_`) && (expectedSessionId === undefined || sessionId === expectedSessionId) ? url.href : null;
  } catch {
    return null;
  }
}
