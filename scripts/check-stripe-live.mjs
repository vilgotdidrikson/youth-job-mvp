import Stripe from "stripe";

const webhookEndpoint = "https://matchnwork.se/api/internal/stripe-live-webhook";
const verifyWebhook = process.argv[2] === "--webhook";

async function main() {
  if (!verifyWebhook) {
    const key = process.env.STRIPE_LIVE_SECRET_KEY;
    if (!/^(?:sk|rk)_live_/.test(key ?? "")) throw new Error("Ange en Stripe-nyckel för live-läge.");
    const stripe = new Stripe(key, { timeout: 8000, maxNetworkRetries: 0 });
    try {
      const sessions = await stripe.checkout.sessions.list({ limit: 1 });
      if (sessions.data.some(session => !session.livemode)) throw new Error("Wrong mode");
    } catch {
      throw new Error("Stripe nekade läsprovet. Kontrollera live-nyckeln och läsbehörigheten för Checkout Sessions.");
    }
    console.log("Stripe godkände live-nyckeln för läsning av Checkout Sessions.");
    return;
  }

  const webhookSecret = process.env.STRIPE_LIVE_WEBHOOK_SECRET;
  if (!webhookSecret?.startsWith("whsec_")) throw new Error("Ange signeringshemligheten för live-webhooken.");
  const payload = JSON.stringify({ id: "evt_matchnwork_configuration_probe", object: "event", type: "matchnwork.configuration_probe", livemode: true, data: { object: {} } });
  const signature = Stripe.webhooks.generateTestHeaderString({ payload, secret: webhookSecret });
  const response = await fetch(webhookEndpoint, {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(10000),
    headers: { "content-type": "application/json", "stripe-signature": signature }, body: payload,
  }).catch(() => null);
  if (response?.status !== 204) throw new Error(`Produktionswebhooken kvitterade inte det signerade provet (HTTP ${response?.status ?? "saknas"}).`);
  console.log("Vercels produktionswebhook godkände signaturen och Stripe godkände produktionsmiljöns live-nyckel.");
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
