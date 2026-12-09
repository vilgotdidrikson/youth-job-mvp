import { handleStripeWebhook } from "@/lib/server/stripe-checkout";

export const runtime = "nodejs";
export const POST = (request: Request) => handleStripeWebhook(request, "live");
