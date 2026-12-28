// Dit au site si les chèques-repas (Edenred Repas) sont activés chez Mollie.
//
// GET -> { ok: true, meal: true | false }
//
// Lecture seule : ni commande, ni paiement, ni remboursement ici (voir la fonction « mollie »).
// Le site affiche « Chèques-repas Edenred acceptés » seulement quand meal = true : rien à changer à la main
// le jour où Edenred et Mollie valident la demande. La clé Mollie reste ici (secret MOLLIE_KEY).

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
};
const out = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), {
    status: s,
    headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": s === 200 ? "public, max-age=600" : "no-store" },
  });

/* réponse gardée 10 min : Mollie n'est pas interrogé à chaque visite */
let MEM: { t: number; meal: boolean } | null = null;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "GET") return out({ ok: false, error: "method" }, 405);
  if (MEM && Date.now() - MEM.t < 600000) return out({ ok: true, meal: MEM.meal });
  /* clé réelle seulement : en mode test, Mollie montre aussi les moyens de paiement en attente */
  const raw = Deno.env.get("MOLLIE_KEY") || Deno.env.get("MOLLIE_API_KEY") || Deno.env.get("MOLLIE") || "";
  const key = (raw.match(/\blive_[A-Za-z0-9]{20,}\b/) || [""])[0];
  if (!key) return out({ ok: false, error: "nokey" }, 503);
  try {
    const r = await fetch("https://api.mollie.com/v2/methods?locale=fr_BE&billingCountry=BE&orderLineCategories=meal", {
      headers: { Authorization: "Bearer " + key },
    });
    if (!r.ok) { await r.body?.cancel(); return out({ ok: false, error: "mollie", code: r.status }, 502); }
    const j = await r.json();
    // deno-lint-ignore no-explicit-any
    const v = (j?._embedded?.methods || []).find((m: any) => m?.id === "voucher");
    const meal = !!v && (!v.status || v.status === "activated");
    MEM = { t: Date.now(), meal };
    return out({ ok: true, meal });
  } catch (_) {
    return out({ ok: false, error: "server" }, 502);
  }
});
