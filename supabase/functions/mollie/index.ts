// Paiement en ligne Haythem Food via Mollie (Bancontact, cartes, Apple Pay, etc.)
//
// POST { amount, desc, ret, o, nc, day } -> garde la commande ici, crée le paiement, renvoie { id, url }
// POST id=tr_xxx (webhook envoyé par Mollie) -> si payé, envoie la commande en cuisine
// GET  ?id=tr_xxx -> renvoie { id, status, paid, amount, method, k, no } (k = clé de la commande en cuisine)
//
// La commande part en cuisine UNE seule fois, dès que Mollie confirme le paiement,
// que le client revienne sur le site ou qu'il ait fermé la page.
// La clé secrète Mollie reste ici (secret MOLLIE_KEY), jamais sur le site public.

const OK_RET = /^https:\/\/(www\.)?haythemfood\.com(\/|$)|^https:\/\/vander185\.github\.io\//;
const FB = Deno.env.get("FB_DB") || "https://haythemfood-2f2e9-default-rtdb.europe-west1.firebasedatabase.app";
const SB = Deno.env.get("SUPABASE_URL") || "";
const SK = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || "";
const SELF = SB + "/functions/v1/mollie";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "content-type, authorization, apikey, x-client-info",
};
const out = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { ...CORS, "Content-Type": "application/json" } });

/* ---- Prix de la carte : un paiement ne peut pas être plus bas que la carte ----
   La carte vient du site (DEFAULT_D dans app.js) et des réglages enregistrés dans Firebase (site_config) :
   prix modifiés, plats ajoutés ou supprimés. Pour chaque plat on garde son prix le plus bas
   (sous-choix compris) : les suppléments et boissons ne font qu'augmenter le prix. */
const SITE = Deno.env.get("SITE_URL") || "https://haythemfood.com";
const nrm = (s: unknown) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
/* m = prix plancher de chaque plat ; ex = prix de chaque supplément (Cheddar, Poulet…) */
type Menu = { m: Map<string, number>; ex: Map<string, number> };
let MENU: { t: number; m: Map<string, number>; ex: Map<string, number> } | null = null;
const FRN: Record<string, string> = { "extra sauce": "sauce en plus" };
async function menuFloors(): Promise<Menu | null> {
  if (MENU && Date.now() - MENU.t < 120000) return MENU;
  try {
    const [js, cf] = await Promise.all([
      fetch(SITE + "/app.js?t=" + Date.now()).then((r) => (r.ok ? r.text() : "")).catch(() => ""),
      fetch(FB + "/site_config.json").then((r) => (r.ok ? r.json() : null)).catch(() => null),
    ]);
    // deno-lint-ignore no-explicit-any
    const CF: any = cf && typeof cf === "object" ? cf : {};
    const dm = js.match(/const DEFAULT_D = `([\s\S]*?)`/);
    const raw: string = (typeof CF.customD === "string" && CF.customD) || (dm ? dm[1] : "");
    if (!raw) return MENU;
    const m = new Map<string, number>(), ex = new Map<string, number>();
    const supCat = nrm((CF.cfg && CF.cfg.supCat) || "Suppléments");
    const add = (k: string, p: number) => { const x = nrm(k); if (x && isFinite(p)) m.set(x, Math.min(m.get(x) ?? Infinity, p)); };
    raw.split("\n").filter(Boolean).forEach((ln, ci) => {
      const [n, , pre, items] = ln.split("|");
      if (items === undefined) return;
      const cat = n.trim(), px = (pre || "").trim();
      const one = (id: string, nm: string, p: number, basen: string) => {
        let lo = p;
        const v = CF.var && (CF.var[id] || CF.var[cat + "|" + basen]);
        // deno-lint-ignore no-explicit-any
        if (Array.isArray(v)) v.forEach((x: any) => { if (x && x.p !== "" && x.p != null && isFinite(+x.p)) lo = Math.min(lo, +x.p); });
        if (/^softs/i.test(basen)) lo = Math.min(lo, 1); // Caprisun à 1 €
        const full = px && !nm.toLowerCase().startsWith(px.toLowerCase()) ? px + " " + nm : nm;
        add(full, lo); add(nm, lo);
        if (FRN[nrm(nm)]) add(FRN[nrm(nm)], lo);
        if (nrm(cat) === supCat) { const k = nrm(nm); ex.set(k, Math.min(ex.get(k) ?? Infinity, p)); if (FRN[k]) ex.set(FRN[k], p); }
      };
      items.split(";").filter(Boolean).forEach((t, j) => {
        const mm = t.trim().match(/^(.*) (\d*\.?\d+)$/);
        if (!mm) return;
        const id = ci + "-" + j, ov = (CF.ov && CF.ov[id]) || {};
        if (ov.del) return;
        const nm = ov.n !== undefined && ov.n !== "" ? String(ov.n) : mm[1].trim();
        const p = ov.p !== undefined && ov.p !== "" ? +ov.p : +mm[2];
        one(id, nm, p, mm[1].trim());
      });
      const ad = CF.added && CF.added[cat];
      // deno-lint-ignore no-explicit-any
      if (Array.isArray(ad)) ad.forEach((a: any, aj: number) => { if (a && !a.del && a.n) one("add-" + ci + "-" + aj, String(a.n), +a.p, String(a.n)); });
    });
    if (m.size < 20) return MENU; // carte illisible : on ne bloque pas les paiements
    MENU = { t: Date.now(), m, ex };
    return MENU;
  } catch (_) { return MENU; }
}
/* Lignes spéciales de la borne : pourboire (❤) et remise formule (🎁) */
const special = (n: unknown) => /^\s*(❤|🎁)/u.test(String(n ?? ""));
/* Suppléments écrits dans le détail de la ligne (« Suppléments : Cheddar (+1,00 €), Poulet (+3,50 €) » sur le site,
   « Extra : Cheddar, Poulet » sur la borne) : chacun doit être payé au prix de la carte.
   Boisson ajoutée à un plat (« Boisson : Coca-Cola ») : au moins 1 € (Caprisun), sauf dans les menus où elle est comprise. */
// deno-lint-ignore no-explicit-any
function extrasFloor(x: any, M: Menu): number {
  const d: string[] = Array.isArray(x?.d) ? x.d.map((v: unknown) => String(v ?? "")) : [];
  let s = 0;
  for (const t of d) {
    const mm = t.match(/^\s*(?:suppl[ée]ments?|extras?)\s*:\s*(.+)$/i);
    if (mm) mm[1].split(/,\s*(?![^(]*\))/).forEach((e) => { const k = nrm(e.replace(/\s*\([^)]*\)\s*$/, "")); const p = M.ex.get(k) ?? M.ex.get(nrm("supplement " + k)); if (p !== undefined && isFinite(p)) s += p; });
    else if (/^\s*boisson\s*:/i.test(t) && !/^menu\b/.test(nrm(x?.n))) s += 1;
  }
  return s;
}
/* Vérifie chaque ligne : { bad } = prix plus bas que la carte (paiement refusé), { unk } = noms absents de la carte */
// deno-lint-ignore no-explicit-any
function checkLines(l: any[], M: Menu) {
  const unk: string[] = [], m = M.m;
  for (const x of l) {
    const paid = +x?.p, q = Math.max(1, Math.round(+x?.q) || 1);
    if (!isFinite(paid) || paid < 0) return { bad: String(x?.n || "?").slice(0, 60) };
    if (special(x?.n)) continue;
    const n = nrm(x?.n), i = n.lastIndexOf(" · ");
    let f = m.get(n);
    if (f === undefined && i > 0) f = m.get(n.slice(0, i));
    if (f === undefined) { unk.push(String(x?.n || "?").slice(0, 60)); continue; }
    if (paid < (f + extrasFloor(x, M)) * q - 0.02) return { bad: String(x?.n || "?").slice(0, 60) };
  }
  return { unk };
}

/* Table mollie_orders (accès réservé à cette fonction) */
const db = (q: string, init: RequestInit = {}) =>
  fetch(SB + "/rest/v1/mollie_orders" + q, {
    ...init,
    headers: { apikey: SK, Authorization: "Bearer " + SK, "Content-Type": "application/json", Prefer: "return=representation", ...(init.headers || {}) },
  });
const row = async (id: string) => {
  const r = await db("?id=eq." + encodeURIComponent(id) + "&select=*");
  const j = r.ok ? await r.json() : [];
  return j[0] || null;
};

/* ---- Pass anonyme Firebase de cette fonction ----
   Les règles Firebase exigent un pass et un « ticket » rl/<identité> pour créer une commande (délai minimum
   entre deux commandes d'une même identité). Cette fonction a sa propre identité anonyme, gardée dans la table
   fb_auth (réservée aux fonctions). Si deux commandes payées arrivent dans le même délai, la deuxième est
   refusée puis réessayée automatiquement (webhook Mollie ou retour du client). GET ?fbid donne cette identité. */
const FBKEY = Deno.env.get("FB_KEY") || "AIzaSyAkrHaF2fTTghW5RsGcwrLg9uxnk8porvQ"; // clé Web publique du projet
let FBP: { t: string; u: string; e: number } | null = null;
async function fbPass(): Promise<{ t: string; u: string } | null> {
  try {
    if (FBP && FBP.e > Date.now() + 60000) return FBP;
    const fa = (q: string, init: RequestInit = {}) => fetch(SB + "/rest/v1/fb_auth" + q, {
      ...init, headers: { apikey: SK, Authorization: "Bearer " + SK, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal", ...(init.headers || {}) },
    });
    const rows = await (await fa("?id=eq.1&select=refresh,uid")).json().catch(() => []);
    let x: { id_token?: string; refresh_token?: string; user_id?: string; expires_in?: string; idToken?: string; refreshToken?: string; localId?: string; expiresIn?: string } | null = null;
    if (Array.isArray(rows) && rows[0] && rows[0].refresh) {
      const r = await fetch("https://securetoken.googleapis.com/v1/token?key=" + FBKEY, {
        method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "grant_type=refresh_token&refresh_token=" + encodeURIComponent(rows[0].refresh),
      });
      if (r.ok) x = await r.json();
    }
    if (!x) {
      const r = await fetch("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + FBKEY, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: '{"returnSecureToken":true}',
      });
      if (!r.ok) return null;
      x = await r.json();
    }
    const t = x!.id_token || x!.idToken || "", u = x!.user_id || x!.localId || "", rf = x!.refresh_token || x!.refreshToken || "";
    if (!t || !u) return null;
    await fa("", { method: "POST", body: JSON.stringify({ id: 1, refresh: rf, uid: u, updated_at: new Date().toISOString() }) });
    FBP = { t, u, e: Date.now() + (+(x!.expires_in || x!.expiresIn || 3600)) * 1000 };
    return FBP;
  } catch (_) { return null; }
}
const withAuth = (u: string, p: { t: string } | null) => p ? u + (u.includes("?") ? "&" : "?") + "auth=" + encodeURIComponent(p.t) : u;
/* clé de commande au format Firebase (ordre chronologique) */
const PCH = "-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz";
function pushId() {
  let now = Date.now(), id = "";
  const ts: string[] = [];
  for (let i = 7; i >= 0; i--) { ts[i] = PCH.charAt(now % 64); now = Math.floor(now / 64); }
  id = ts.join("");
  for (let i = 0; i < 12; i++) id += PCH.charAt(Math.floor(Math.random() * 64));
  return id;
}

/* Numéro de commande du jour : même méthode que le site (file /q/<jour> dans Firebase) */
async function takeNo(day: string): Promise<number | null> {
  try {
    const r = await fetch(withAuth(`${FB}/q/${day}.json`, await fbPass()), { method: "POST", body: JSON.stringify({ ".sv": "timestamp" }) });
    if (!r.ok) return null;
    const k = (await r.json()).name;
    const all = await (await fetch(`${FB}/q/${day}.json?shallow=true`)).json();
    const i = Object.keys(all || {}).sort().indexOf(k);
    return i > -1 ? i : null;
  } catch (_) { return null; }
}

/* Envoie la commande payée en cuisine (une seule fois) */
async function finalize(id: string, paidAmount: number) {
  // on « réserve » la commande : si deux appels arrivent en même temps, un seul passe
  const c = await db("?id=eq." + encodeURIComponent(id) + "&state=eq.new", {
    method: "PATCH", body: JSON.stringify({ state: "creating", updated_at: new Date().toISOString() }),
  });
  const got = c.ok ? await c.json() : [];
  const r = got[0];
  if (!r) return; // déjà envoyée, en cours d'envoi, ou commande inconnue
  try {
    const nc = r.nc || {};
    const i = await takeNo(r.day);
    if (i == null) throw new Error("numero");
    const n = Math.max(1, Math.round(+nc.start) || 1) + i;
    const no = String(nc.pre || "") + String(n).padStart(Math.min(4, Math.max(1, Math.round(+nc.pad) || 1)), "0");
    const o = { ...r.o, no, nn: n, off: 0, st: 0, t: Date.now(), pd: { id, a: paidAmount } };
    // commande + ticket anti-spam écrits ensemble (sans pass : ancienne méthode, refusée une fois les règles durcies)
    const fp = await fbPass();
    let k = "";
    if (fp) {
      const nk = pushId();
      const p = await fetch(withAuth(`${FB}/.json`, fp), { method: "PATCH", body: JSON.stringify({ ["orders/" + nk]: o, ["rl/" + fp.u]: { ".sv": "timestamp" } }) });
      if (p.ok) k = nk;
    }
    if (!k) {
      const p = await fetch(withAuth(`${FB}/orders.json`, fp), { method: "POST", body: JSON.stringify(o) });
      if (!p.ok) throw new Error("firebase " + p.status);
      k = (await p.json()).name;
    }
    // fait sonner les écrans cuisine (même écran éteint)
    try { await fetch(SB + "/functions/v1/push", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ act: "new", k }) }); } catch (_) { /* rien */ }
    await db("?id=eq." + encodeURIComponent(id), {
      method: "PATCH", body: JSON.stringify({ state: "done", fb_key: k, no, updated_at: new Date().toISOString() }),
    });
  } catch (_) {
    // échec : on remet la commande en attente, le prochain appel (Mollie ou le client) réessaiera
    await db("?id=eq." + encodeURIComponent(id), { method: "PATCH", body: JSON.stringify({ state: "new" }) });
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  /* clé Mollie : secret MOLLIE_KEY (ou MOLLIE_API_KEY), espaces et guillemets en trop retirés */
  const raw = Deno.env.get("MOLLIE_KEY") || Deno.env.get("MOLLIE_API_KEY") || Deno.env.get("MOLLIE") || "";
  let key = raw.trim().replace(/^["']|["']$/g, "").trim();
  /* si on a collé tout un bloc JSON copié depuis Mollie, on y retrouve la clé test_/live_ */
  let fields: string[] = [];
  if (key.startsWith("{")) {
    try {
      const found: string[] = [];
      const walk = (v: unknown, path: string) => {
        if (typeof v === "string") { if (/^(live|test)_[A-Za-z0-9]{20,}$/.test(v.trim())) found.push(v.trim()); else if (/^access_[A-Za-z0-9]{20,}$/.test(v.trim())) found.push(v.trim()); }
        else if (v && typeof v === "object") for (const [k2, v2] of Object.entries(v)) { fields.push(path + k2); walk(v2, path + k2 + "."); }
      };
      walk(JSON.parse(key), "");
      found.sort((a, b) => (/^(live|test)_/.test(a) ? 0 : 1) - (/^(live|test)_/.test(b) ? 0 : 1));
      if (found[0]) key = found[0];
    } catch (_) { /* pas du JSON valide */ }
  } else {
    const m = key.match(/\b(live|test)_[A-Za-z0-9]{20,}\b/);
    if (m) key = m[0];
  }
  if (!/^(live|test|access)_[A-Za-z0-9_\-]{20,}$/.test(key)) {
    const names = Object.keys(Deno.env.toObject()).filter((n) => /mollie/i.test(n)); // noms seulement, jamais les valeurs
    const why = !raw ? "secret MOLLIE_KEY absent" : /^(access|org)_/.test(key) ? "clé d'accès (access_) au lieu de la clé API test_/live_" : "format de clé inattendu (doit commencer par test_ ou live_)";
    const cls = (c: string) => /[a-z]/.test(c) ? "a" : /[A-Z]/.test(c) ? "A" : /[0-9]/.test(c) ? "9" : c === "_" ? "_" : c === "-" ? "-" : c === " " ? "sp" : "?";
    const diag = { len: key.length, head: key.slice(0, 5), kinds: Array.from(new Set(Array.from(key).map(cls))).join(""), fields: fields.slice(0, 40) };
    return out({ error: "nokey", why, secrets: names, diag }, 503);
  }
  const api = (path: string, init: RequestInit = {}) =>
    fetch("https://api.mollie.com/v2/" + path, {
      ...init,
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    });
  const pay = async (id: string) => {
    const r = await api("payments/" + id);
    return r.ok ? await r.json() : null;
  };
  /* Remboursement d'une commande annulée en cuisine.
     Réservé à l'écran cuisine : il doit prouver qu'il connaît le mot de passe Firebase
     (l'écriture sur la commande n'est acceptée par Firebase qu'avec ce mot de passe). */
  const fbProof = (wk: string, path: string, val: unknown) =>
    fetch(`${FB}/.json`, { method: "PATCH", body: JSON.stringify({ [path]: val, proof: { k: wk, t: { ".sv": "timestamp" } } }) });
  const refund = async (b: Record<string, unknown>) => {
    const id = String(b.id || ""), k = String(b.k || ""), wk = String(b.wk || "");
    if (!/^tr_\w{4,40}$/.test(id) || !/^[-\w]{10,40}$/.test(k) || !/^[0-9a-f]{64}$/.test(wk)) return out({ error: "bad" }, 400);
    const o = await fetch(`${FB}/orders/${k}.json`).then((r) => r.json()).catch(() => null);
    if (!o || !o.pd || o.pd.id !== id) return out({ error: "order" }, 404);
    const a = await fbProof(wk, `orders/${k}/rf`, { st: "en cours", t: { ".sv": "timestamp" } });
    if (!a.ok) return out({ error: "auth" }, 403);
    const p = await pay(id);
    if (!p) return out({ error: "mollie" }, 502);
    const done = +(p.amountRefunded?.value || 0);
    const left = Math.round((+p.amount.value - done) * 100) / 100;
    let rf: Record<string, unknown> = { st: "déjà remboursé", a: done };
    if (left > 0) {
      if (p.status !== "paid") { await fbProof(wk, `orders/${k}/rf`, null); return out({ error: "notpaid", status: p.status }, 409); }
      const r = await api(`payments/${id}/refunds`, {
        method: "POST",
        body: JSON.stringify({ amount: { currency: "EUR", value: left.toFixed(2) }, description: `Commande ${o.no || ""} annulée` }),
      });
      const j = await r.json();
      if (!r.ok) { await fbProof(wk, `orders/${k}/rf`, null); return out({ error: "refund", detail: j.detail || "" }, 502); }
      rf = { id: j.id, st: j.status, a: +j.amount.value };
    }
    await fbProof(wk, `orders/${k}/rf`, { ...rf, t: { ".sv": "timestamp" } });
    return out({ ok: true, ...rf });
  };
  try {
    const ct = req.headers.get("content-type") || "";

    /* 1) Mollie prévient que le statut d'un paiement a changé */
    if (req.method === "POST" && ct.includes("application/x-www-form-urlencoded")) {
      const id = new URLSearchParams(await req.text()).get("id") || "";
      if (/^tr_\w{4,40}$/.test(id)) {
        const p = await pay(id);
        if (p && p.status === "paid") await finalize(id, +p.amount.value);
      }
      return new Response("ok", { headers: CORS });
    }

    /* 2) Le site (ou l'écran cuisine) demande où en est un paiement */
    if (req.method === "GET") {
      const id = new URL(req.url).searchParams.get("id") || "";
      /* ?ping : dit seulement si la clé est en mode test ou réel (jamais la clé) */
      if (new URL(req.url).searchParams.has("ping")) return out({ ok: true, mode: key.startsWith("live_") ? "live" : key.startsWith("test_") ? "test" : "access" });
      /* ?fbid : identité anonyme Firebase de cette fonction (vérifie que son pass fonctionne) */
      if (new URL(req.url).searchParams.has("fbid")) { const p = await fbPass(); return out({ ok: !!p, uid: p ? p.u : null }); }
      if (!/^tr_\w{4,40}$/.test(id)) return out({ error: "id" }, 400);
      const q = await api("payments/" + id);
      if (!q.ok) return out({ error: "mollie", code: q.status }, 502);
      const p = await q.json();
      const paid = p.status === "paid";
      let k = null, no = null, known = false;
      if (SK) {
        let r = await row(id);
        known = !!r;
        if (r && paid && r.state === "new") { await finalize(id, +p.amount.value); r = await row(id); }
        if (r) { k = r.fb_key; no = r.no; }
      }
      return out({
        id: p.id, status: p.status, paid,
        amount: +p.amount.value, method: p.method || "", test: p.mode === "test",
        k, no, known,
      });
    }

    /* 3) Le site crée un paiement pour une commande */
    if (req.method === "POST") {
      const b = await req.json().catch(() => ({}));
      if (b.act === "refund") return await refund(b);
      const amount = Math.round(+b.amount * 100) / 100;
      const ret = String(b.ret || "");
      if (!(amount >= 0.5 && amount <= 500)) return out({ error: "amount" }, 400);
      if (!OK_RET.test(ret)) return out({ error: "ret" }, 400);
      const o = b.o && typeof b.o === "object" ? b.o : null;
      // un paiement sans commande ne sert qu'à « prouver » un faux paiement en cuisine : refusé
      if (!o) return out({ error: "order" }, 400);
      const day = /^\d{4}-\d{2}-\d{2}$/.test(String(b.day || "")) ? String(b.day) : new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Brussels" });
      if (o) {
        // la commande doit avoir des articles et un total égal au montant payé
        const l = Array.isArray(o.l) ? o.l : [];
        const sum = l.reduce((s: number, x: { p?: number }) => s + (+x.p || 0), 0);
        if (!l.length || l.length > 60 || Math.abs(sum - amount) > 0.02) return out({ error: "order" }, 400);
        if (JSON.stringify(o).length > 20000) return out({ error: "order" }, 400);
        // prix comparés à la carte : un prix trafiqué (plus bas que la carte) est refusé
        const m = await menuFloors();
        if (m) {
          const c = checkLines(l, m);
          if (c.bad) return out({ error: "price", item: c.bad }, 409);
          // la borne n'est plus dispensée : n'importe qui pourrait écrire src « borne » pour cacher un article inventé
          o.pv = c.unk && c.unk.length ? { u: c.unk.slice(0, 10) } : 1; // pv = 1 : prix vérifiés
        } else o.pv = 0; // carte injoignable : la cuisine voit « Prix non vérifié » et vérifie
      }
      const base = {
        amount: { currency: "EUR", value: amount.toFixed(2) },
        description: String(b.desc || "Commande Haythem Food").slice(0, 140),
        redirectUrl: ret,
        ...(o && SB ? { webhookUrl: SELF } : {}),
        locale: "fr_BE",
      };
      /* Titres-repas (Edenred Repas, Pluxee Lunch, Monizze Meal) : Mollie ne les propose au client que si
         le paiement liste les articles avec la catégorie « meal ». Pourboire et remise (❤ 🎁) n'y ont pas droit :
         le client paie cette partie avec un autre moyen. Si Mollie refuse les lignes, le paiement est
         recréé sans elles (comme avant) : le paiement en ligne ne casse jamais à cause des titres-repas. */
      const cents = (v: unknown) => Math.round((+v || 0) * 100);
      // deno-lint-ignore no-explicit-any
      const lines = (Array.isArray(o.l) ? o.l : []).filter((x: any) => cents(x?.p) > 0).map((x: any) => {
        const v = (cents(x.p) / 100).toFixed(2);
        return {
          description: String(x?.n || "Article").slice(0, 100) || "Article",
          quantity: 1,
          unitPrice: { currency: "EUR", value: v },
          totalAmount: { currency: "EUR", value: v },
          ...(special(x?.n) ? {} : { categories: ["meal"] }),
        };
      });
      const linesOk = lines.length > 0 &&
        lines.reduce((s: number, x: { totalAmount: { value: string } }) => s + cents(x.totalAmount.value), 0) === cents(amount);
      let r = await api("payments", { method: "POST", body: JSON.stringify(linesOk ? { ...base, lines } : base) });
      if (!r.ok && linesOk) { await r.body?.cancel(); r = await api("payments", { method: "POST", body: JSON.stringify(base) }); }
      const p = await r.json();
      if (!r.ok) return out({ error: "mollie", detail: p.detail || "" }, 502);
      if (o && SK) {
        const nc = b.nc && typeof b.nc === "object" ? { pre: String(b.nc.pre || "").slice(0, 6), pad: +b.nc.pad || 1, start: +b.nc.start || 1 } : {};
        const s = await db("", { method: "POST", body: JSON.stringify({ id: p.id, o, nc, day, amount }) });
        if (!s.ok) return out({ error: "store" }, 500);
      }
      return out({ id: p.id, url: p._links.checkout.href });
    }
    return out({ error: "method" }, 405);
  } catch (e) {
    return out({ error: "server", detail: String(e) }, 500);
  }
});
