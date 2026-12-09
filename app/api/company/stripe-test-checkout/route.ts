import { startStripeCheckout } from "@/lib/server/stripe-checkout";

export const runtime = "nodejs";
export const POST = (request: Request) => startStripeCheckout(request, "test");
