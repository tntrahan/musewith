// MuseWith site server: accounts, saved templates and the copy counter.
// Runs as a Cloudflare Worker in front of the plain files in site/. Cloudflare sends only
// /auth/* and /api/* here (see "run_worker_first" in wrangler.jsonc). Every other address
// is served straight from site/ with no Worker run, so page views cost nothing.
//
// Log in: Discord or Google (OAuth). We never see or store a password. We keep the verified
// email, a display name, which templates the person saved or copied, and the skins they
// saved in the Skin Builder. Nothing else.
// Joining puts the person on the Skin Builder waitlist.
//
// Settings (Cloudflare dashboard, Workers, musewith, Settings, Variables and Secrets):
//   DISCORD_CLIENT_ID, GOOGLE_CLIENT_ID      plain text, from each provider's developer page
//   DISCORD_CLIENT_SECRET, GOOGLE_CLIENT_SECRET   secret
//   ADMIN_EMAILS     secret, the email(s) allowed to see /stats/ and /admin/, comma separated
//   AFFILIATE_EMAIL_TO  secret, the inbox that hello@musewith.app forwards to. Affiliation
//                    requests are emailed there through the AFFILIATE_MAIL binding
//                    (wrangler.jsonc, off until Tracey sets this up). The address never
//                    reaches the browser. Cloudflare only sends to addresses verified in Email
//                    Routing, so this must be that verified inbox. Without it, requests are
//                    still kept and show on /admin/.
// Saved skins (2026-12-05): a member's theme specs from the Skin Builder preview, checked
// against the theme spec schema before they are stored. At most MAX_SKINS each.
// Database: the D1 binding DB (wrangler.jsonc). Tables are created on first use, so there is
// no separate setup step. Schema: SCHEMA below.

import { EmailMessage } from "cloudflare:email";
import { themeSpecSchema } from "../src/spec/schema";
import { checkTemplate, printTemplate, upgradeTemplate, type TemplateSpec } from "../src/maker/spec";
import fontsFile from "../library/fonts.json";
import { migrate, MigrateError } from "../src/spec/migrate";
import type { LibraryIndex } from "../src/spec/arrangement";
// Written by scripts/build-preview.ts. Saved skins move to the current spec version with it.
import libraryIndex from "../site/skin-builder/preview/pack/library.json";
const LIBRARY = libraryIndex as unknown as LibraryIndex;

export interface Env {
  DB: D1Database;
  ASSETS: { fetch(req: Request | string): Promise<Response> };
  DISCORD_CLIENT_ID?: string;
  DISCORD_CLIENT_SECRET?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  ADMIN_EMAILS?: string;
  AFFILIATE_EMAIL_TO?: string;
  AFFILIATE_MAIL?: { send(message: EmailMessage): Promise<void> };
  // Stripe (template maker checkout, 2026-12-28). Secrets set in Cloudflare, never in this repo.
  // STRIPE_TEMPLATE_PRODUCT is the product id of the template in Stripe (its tax code must be
  // eligible for Managed Payments). Without these, checkout answers that it is not open yet.
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
  STRIPE_TEMPLATE_PRODUCT?: string;
}

// The parts of Cloudflare's D1 API this file uses.
export interface D1Result<T> {
  results: T[];
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<unknown>;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<unknown>;
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, created_at TEXT NOT NULL, last_login TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS identities (provider TEXT NOT NULL, provider_id TEXT NOT NULL, user_id TEXT NOT NULL, PRIMARY KEY (provider, provider_id))`,
  `CREATE TABLE IF NOT EXISTS sessions (id_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL)`,
  // One row per press of "Copy code". user_id is empty for visitors who are not logged in.
  `CREATE TABLE IF NOT EXISTS copies (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, user_id TEXT, at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS copies_slug ON copies (slug)`,
  `CREATE INDEX IF NOT EXISTS copies_user ON copies (user_id)`,
  // Copies made from the Free Lite Edits page (Tracey, 2026-12-06). Each also counts in copies,
  // so this table only says how many of them were edited versions.
  `CREATE TABLE IF NOT EXISTS lite_copies (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS lite_copies_slug ON lite_copies (slug)`,
  `CREATE TABLE IF NOT EXISTS favorites (user_id TEXT NOT NULL, slug TEXT NOT NULL, at TEXT NOT NULL, PRIMARY KEY (user_id, slug))`,
  // Templates a member took off their "copied" list. Copies up to cleared_at stay hidden from
  // that list. The copies themselves stay, so the copy counts never drop. A new copy shows again.
  `CREATE TABLE IF NOT EXISTS copies_cleared (user_id TEXT NOT NULL, slug TEXT NOT NULL, cleared_at TEXT NOT NULL, PRIMARY KEY (user_id, slug))`,
  // Bans and discounts Tracey sets on /admin/. A separate table, so adding it needed no change
  // to users. discount_until empty means the discount never ends. Checkout reads the discount
  // (Phase 4).
  `CREATE TABLE IF NOT EXISTS user_flags (user_id TEXT PRIMARY KEY, banned_at TEXT, ban_reason TEXT, discount_percent INTEGER, discount_until TEXT, discount_note TEXT, updated_at TEXT NOT NULL)`,
  // Every admin change, so it can be traced later.
  `CREATE TABLE IF NOT EXISTS skins (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, name TEXT NOT NULL, spec TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS skins_user ON skins (user_id, updated_at)`,
  `CREATE TABLE IF NOT EXISTS made_templates (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, name TEXT NOT NULL, spec TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS made_templates_user ON made_templates (user_id, updated_at)`,
  // Paid templates (Tracey, 2026-12-28: the template maker is never free, $5 per template). One
  // row per saved template once paid. session_id is Stripe's checkout session, or "owner" or
  // "discount" for a template that cost nothing. The template stays unlocked through later edits.
  // no_credit is 1 once the buyer paid to take the "made with MuseWith" credit off ($1 more).
  `CREATE TABLE IF NOT EXISTS made_purchases (made_id TEXT PRIMARY KEY, user_id TEXT NOT NULL, session_id TEXT NOT NULL, amount INTEGER NOT NULL, at TEXT NOT NULL, no_credit INTEGER NOT NULL DEFAULT 0)`,
  // Affiliation requests from /affiliates/ (Tracey, 2026-12-09). Members only. emailed is 1 once
  // the request reached the inbox.
  `CREATE TABLE IF NOT EXISTS affiliate_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id TEXT NOT NULL, name TEXT NOT NULL, site TEXT NOT NULL, button TEXT NOT NULL, note TEXT, at TEXT NOT NULL, emailed INTEGER NOT NULL DEFAULT 0)`,
  `CREATE INDEX IF NOT EXISTS affiliate_requests_user ON affiliate_requests (user_id, at)`,
  `CREATE TABLE IF NOT EXISTS admin_log (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, admin_email TEXT NOT NULL, user_id TEXT NOT NULL, action TEXT NOT NULL, detail TEXT)`,
];

const SESSION_DAYS = 30;
// Discord asks every app to name itself in this header.
const USER_AGENT = "MuseWith (https://musewith.app, 1.0)";

// A login step that failed. Its code shows on the account page (like "discord-token-401-
// invalid_client") and in the Worker's logs, so a failed login can be traced. Codes hold no
// secrets or personal data.
class LoginError extends Error {}
const SESSION_COOKIE = "mw_session";
const STATE_COOKIE = "mw_oauth";
// A template's address under /templates/, like "post-templates/hearthside".
const SLUG = /^[a-z0-9-]{1,40}\/[a-z0-9-]{1,60}$/;

interface Provider {
  authorize: string;
  token: string;
  scope: string;
  clientId(env: Env): string | undefined;
  clientSecret(env: Env): string | undefined;
  // Returns the verified account, or null when the email is missing or unverified.
  profile(accessToken: string): Promise<{ id: string; email: string; name: string } | null>;
}

const PROVIDERS: Record<string, Provider> = {
  discord: {
    authorize: "https://discord.com/oauth2/authorize",
    token: "https://discord.com/api/oauth2/token",
    scope: "identify email",
    clientId: (env) => env.DISCORD_CLIENT_ID,
    clientSecret: (env) => env.DISCORD_CLIENT_SECRET,
    async profile(token) {
      const r = await fetch("https://discord.com/api/users/@me", { headers: { Authorization: `Bearer ${token}`, "user-agent": USER_AGENT } });
      if (!r.ok) throw new LoginError(`profile-${r.status}`);
      const u = (await r.json()) as { id: string; username: string; global_name?: string; email?: string; verified?: boolean };
      if (!u.email || !u.verified) return null;
      return { id: u.id, email: u.email, name: u.global_name || u.username };
    },
  },
  google: {
    authorize: "https://accounts.google.com/o/oauth2/v2/auth",
    token: "https://oauth2.googleapis.com/token",
    scope: "openid email profile",
    clientId: (env) => env.GOOGLE_CLIENT_ID,
    clientSecret: (env) => env.GOOGLE_CLIENT_SECRET,
    async profile(token) {
      const r = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${token}` } });
      if (!r.ok) throw new LoginError(`profile-${r.status}`);
      const u = (await r.json()) as { sub: string; email?: string; email_verified?: boolean; name?: string; given_name?: string };
      if (!u.email || !u.email_verified) return null;
      return { id: u.sub, email: u.email, name: u.given_name || u.name || u.email.split("@")[0]! };
    },
  },
};

let schemaReady: Promise<unknown> | null = null;
function ensureSchema(env: Env) {
  schemaReady ??= env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s))).catch((e) => {
    schemaReady = null;
    throw e;
  });
  return schemaReady;
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const p = url.pathname;
    try {
      await ensureSchema(env);
      let m: RegExpMatchArray | null;
      if ((m = p.match(/^\/auth\/login\/(\w+)$/)) && req.method === "GET") return login(req, env, m[1]!);
      if ((m = p.match(/^\/auth\/callback\/(\w+)$/)) && req.method === "GET") return callback(req, env, m[1]!);
      if (p === "/auth/logout" && req.method === "POST") return logout(req, env);
      if (p === "/api/me" && req.method === "GET") return me(req, env);
      if (p === "/api/copy" && req.method === "POST") return copy(req, env);
      if (p === "/api/favorite" && req.method === "POST") return favorite(req, env);
      if (p === "/api/list/remove" && req.method === "POST") return removeFromList(req, env);
      if (p === "/api/account" && req.method === "DELETE") return deleteAccount(req, env);
      if (p === "/api/stats" && req.method === "GET") return stats(req, env);
      if (p === "/api/admin/users" && req.method === "GET") return adminUsers(req, env);
      if (p === "/api/admin/user" && req.method === "POST") return adminChange(req, env);
      if (p === "/api/affiliate" && req.method === "POST") return affiliateRequest(req, env);
      if (p === "/api/admin/affiliates" && req.method === "GET") return adminAffiliates(req, env);
      if (p === "/api/health" && req.method === "GET") return health(req, env);
      if (p === "/api/skins" && req.method === "GET") return listSkins(req, env);
      if (p === "/api/skins" && req.method === "POST") return saveSkin(req, env);
      if ((m = p.match(/^\/api\/skins\/([\w-]{1,40})$/)) && req.method === "GET") return getSkin(req, env, m[1]!);
      if ((m = p.match(/^\/api\/skins\/([\w-]{1,40})$/)) && req.method === "DELETE") return deleteSkin(req, env, m[1]!);
      if (p === "/api/made" && req.method === "GET") return listMade(req, env);
      if (p === "/api/made" && req.method === "POST") return saveMade(req, env);
      if ((m = p.match(/^\/api\/made\/([\w-]{1,40})$/)) && req.method === "GET") return getMade(req, env, m[1]!);
      if ((m = p.match(/^\/api\/made\/([\w-]{1,40})$/)) && req.method === "DELETE") return deleteMade(req, env, m[1]!);
      if ((m = p.match(/^\/api\/made\/([\w-]{1,40})\/checkout$/)) && req.method === "POST") return madeCheckout(req, env, m[1]!);
      if ((m = p.match(/^\/api\/made\/([\w-]{1,40})\/code$/)) && req.method === "GET") return madeCode(req, env, m[1]!);
      if (p === "/api/stripe/webhook" && req.method === "POST") return stripeWebhook(req, env);
      return json({ error: "Not found" }, 404);
    } catch (e) {
      console.error(e);
      return json({ error: "Something went wrong on our side. Please try again." }, 500);
    }
  },
};

// ---------- Helpers ----------

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers },
  });
}

function redirect(to: string, cookies: string[] = []): Response {
  const h = new Headers({ location: to, "cache-control": "no-store" });
  for (const c of cookies) h.append("set-cookie", c);
  return new Response(null, { status: 302, headers: h });
}

function cookie(req: Request, name: string): string | null {
  for (const part of (req.headers.get("cookie") ?? "").split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return null;
}

function setCookie(name: string, value: string, maxAge: number): string {
  return `${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}

function randomToken(bytes = 32): string {
  const a = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...a)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sha256(s: string): Promise<string> {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const now = () => new Date().toISOString();

// Only same-site paths, so a login link can never send someone to another site afterward.
function safeNext(next: string | null): string {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.includes("\\") ? next : "/account/";
}

// Changes (POST, DELETE) must come from our own pages. Stops other sites from acting for a
// logged-in visitor.
function sameOrigin(req: Request): boolean {
  return req.headers.get("origin") === new URL(req.url).origin;
}

interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

async function currentUser(req: Request, env: Env): Promise<User | null> {
  const token = cookie(req, SESSION_COOKIE);
  if (!token) return null;
  return env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.created_at FROM sessions s JOIN users u ON u.id = s.user_id
       LEFT JOIN user_flags f ON f.user_id = u.id
      WHERE s.id_hash = ? AND s.expires_at > ? AND f.banned_at IS NULL`,
  )
    .bind(await sha256(token), Date.now())
    .first<User>();
}

// Template addresses are checked against the real site files, so the counter only ever
// holds templates that exist.
async function templateExists(req: Request, env: Env, slug: string): Promise<boolean> {
  if (!SLUG.test(slug)) return false;
  const r = await env.ASSETS.fetch(new URL(`/templates/${slug}/template.txt`, req.url).toString());
  return r.ok;
}

// ---------- Log in and out ----------

function login(req: Request, env: Env, name: string): Response {
  const provider = PROVIDERS[name];
  const clientId = provider?.clientId(env);
  if (!provider || !clientId) return redirect("/account/?error=unavailable");
  const url = new URL(req.url);
  const state = randomToken(16);
  const next = safeNext(url.searchParams.get("next"));
  const go = new URL(provider.authorize);
  go.search = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${url.origin}/auth/callback/${name}`,
    response_type: "code",
    scope: provider.scope,
    state,
    prompt: name === "google" ? "select_account" : "none",
  }).toString();
  return redirect(go.toString(), [setCookie(STATE_COOKIE, `${state}|${next}`, 600)]);
}

async function callback(req: Request, env: Env, name: string): Promise<Response> {
  const provider = PROVIDERS[name];
  const url = new URL(req.url);
  const saved = cookie(req, STATE_COOKIE) ?? "";
  const [state, next] = [saved.split("|")[0], safeNext(saved.split("|").slice(1).join("|") || null)];
  const clear = setCookie(STATE_COOKIE, "", 0);
  const code = url.searchParams.get("code");
  if (!provider || !code || !state || url.searchParams.get("state") !== state) return redirect("/account/?error=cancelled", [clear]);

  const fail = (why: string) => {
    const code = `${name}-${why}`.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 80);
    console.error("login failed", code);
    return redirect(`/account/?error=failed&code=${code}`, [clear]);
  };
  if (!provider.clientSecret(env)) return fail("no-secret");
  const tokenRes = await fetch(provider.token, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", accept: "application/json", "user-agent": USER_AGENT },
    body: new URLSearchParams({
      client_id: provider.clientId(env) ?? "",
      client_secret: provider.clientSecret(env) ?? "",
      grant_type: "authorization_code",
      code,
      redirect_uri: `${url.origin}/auth/callback/${name}`,
    }),
  });
  if (!tokenRes.ok) {
    let reason = "";
    try {
      reason = String(((await tokenRes.json()) as { error?: unknown }).error ?? "");
    } catch {}
    return fail(`token-${tokenRes.status}-${reason}`);
  }
  const { access_token } = (await tokenRes.json()) as { access_token?: string };
  if (!access_token) return fail("no-token");
  let profile;
  try {
    profile = await provider.profile(access_token);
  } catch (e) {
    if (e instanceof LoginError) return fail(e.message);
    throw e;
  }
  if (!profile) return redirect("/account/?error=unverified", [clear]);

  // Find the account by this login, then by email (so Discord and Google with the same
  // verified email share one account). Otherwise make a new one.
  const email = profile.email.toLowerCase();
  const t = now();
  let userId =
    (await env.DB.prepare(`SELECT user_id FROM identities WHERE provider = ? AND provider_id = ?`).bind(name, profile.id).first<{ user_id: string }>())
      ?.user_id ?? (await env.DB.prepare(`SELECT id FROM users WHERE email = ?`).bind(email).first<{ id: string }>())?.id;
  // A banned account can't log in.
  if (userId && (await env.DB.prepare(`SELECT banned_at FROM user_flags WHERE user_id = ? AND banned_at IS NOT NULL`).bind(userId).first())) {
    return redirect("/account/?error=banned", [clear]);
  }
  const steps = [];
  if (!userId) {
    userId = crypto.randomUUID();
    steps.push(env.DB.prepare(`INSERT INTO users (id, email, name, created_at, last_login) VALUES (?, ?, ?, ?, ?)`).bind(userId, email, profile.name, t, t));
  } else {
    steps.push(env.DB.prepare(`UPDATE users SET email = ?, last_login = ? WHERE id = ?`).bind(email, t, userId));
  }
  steps.push(env.DB.prepare(`INSERT OR IGNORE INTO identities (provider, provider_id, user_id) VALUES (?, ?, ?)`).bind(name, profile.id, userId));
  const session = randomToken();
  steps.push(
    env.DB.prepare(`INSERT INTO sessions (id_hash, user_id, expires_at) VALUES (?, ?, ?)`).bind(await sha256(session), userId, Date.now() + SESSION_DAYS * 864e5),
  );
  // Old sessions are tidied here, so no scheduled job is needed.
  steps.push(env.DB.prepare(`DELETE FROM sessions WHERE expires_at < ?`).bind(Date.now()));
  await env.DB.batch(steps);
  return redirect(next, [clear, setCookie(SESSION_COOKIE, session, SESSION_DAYS * 86400)]);
}

async function logout(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const token = cookie(req, SESSION_COOKIE);
  if (token) await env.DB.prepare(`DELETE FROM sessions WHERE id_hash = ?`).bind(await sha256(token)).run();
  return json({ ok: true }, 200, { "set-cookie": setCookie(SESSION_COOKIE, "", 0) });
}

// ---------- Account data ----------

async function me(req: Request, env: Env): Promise<Response> {
  const user = await currentUser(req, env);
  if (!user) return json({ user: null });
  const favs = await env.DB.prepare(`SELECT slug FROM favorites WHERE user_id = ? ORDER BY at DESC`).bind(user.id).all<{ slug: string }>();
  const copied = await env.DB.prepare(
    `SELECT c.slug, MAX(c.at) AS last FROM copies c
       LEFT JOIN copies_cleared x ON x.user_id = c.user_id AND x.slug = c.slug
      WHERE c.user_id = ?1 AND (x.cleared_at IS NULL OR c.at > x.cleared_at)
      GROUP BY c.slug ORDER BY last DESC`,
  )
    .bind(user.id)
    .all<{ slug: string }>();
  return json({
    user: { name: user.name, email: user.email, joined: user.created_at, admin: isAdmin(env, user), discount: await activeDiscount(env, user.id) },
    favorites: favs.results.map((r) => r.slug),
    copied: copied.results.map((r) => r.slug),
  });
}

async function copy(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  // Body: { slug, lite? }. lite is true for a copy from the Free Lite Edits page.
  let body: { slug?: unknown; lite?: unknown } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {}
  const slug = typeof body.slug === "string" ? body.slug : "";
  if (!(await templateExists(req, env, slug))) return json({ error: "Unknown template" }, 400);
  const user = await currentUser(req, env);
  await env.DB.prepare(`INSERT INTO copies (slug, user_id, at) VALUES (?, ?, ?)`).bind(slug, user?.id ?? null, now()).run();
  if (body.lite === true) await env.DB.prepare(`INSERT INTO lite_copies (slug, at) VALUES (?, ?)`).bind(slug, now()).run();
  return json({ ok: true });
}

async function favorite(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Log in to save templates" }, 401);
  let body: { slug?: unknown; saved?: unknown } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {}
  const slug = typeof body.slug === "string" ? body.slug : "";
  if (!(await templateExists(req, env, slug))) return json({ error: "Unknown template" }, 400);
  if (body.saved) await env.DB.prepare(`INSERT OR IGNORE INTO favorites (user_id, slug, at) VALUES (?, ?, ?)`).bind(user.id, slug, now()).run();
  else await env.DB.prepare(`DELETE FROM favorites WHERE user_id = ? AND slug = ?`).bind(user.id, slug).run();
  return json({ ok: true, saved: !!body.saved });
}

// Takes templates off a member's "Saved for later" or "Templates you copied" list.
// Body: { list: "saved" | "copied", slugs: string[] } or { list, all: true }.
async function removeFromList(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  let body: { list?: unknown; slugs?: unknown; all?: unknown } = {};
  try {
    body = (await req.json()) as typeof body;
  } catch {}
  if (body.list !== "saved" && body.list !== "copied") return json({ error: "Unknown list" }, 400);
  const all = body.all === true;
  const slugs = Array.isArray(body.slugs) ? body.slugs.filter((x): x is string => typeof x === "string" && /^[\w/-]{1,120}$/.test(x)).slice(0, 500) : [];
  if (!all && !slugs.length) return json({ error: "Nothing picked" }, 400);
  const at = now();
  if (body.list === "saved") {
    if (all) await env.DB.prepare(`DELETE FROM favorites WHERE user_id = ?`).bind(user.id).run();
    else await env.DB.batch(slugs.map((x) => env.DB.prepare(`DELETE FROM favorites WHERE user_id = ? AND slug = ?`).bind(user.id, x)));
  } else {
    const mark = `INSERT INTO copies_cleared (user_id, slug, cleared_at) VALUES (?1, ?2, ?3)
                  ON CONFLICT (user_id, slug) DO UPDATE SET cleared_at = excluded.cleared_at`;
    if (all) {
      const rows = await env.DB.prepare(`SELECT DISTINCT slug FROM copies WHERE user_id = ?`).bind(user.id).all<{ slug: string }>();
      slugs.splice(0, slugs.length, ...rows.results.map((r) => r.slug));
    }
    if (slugs.length) await env.DB.batch(slugs.map((x) => env.DB.prepare(mark).bind(user.id, x, at)));
  }
  return json({ ok: true });
}

// Deletes the account, its logins, sessions and saved templates. Copy counts stay, with
// the name taken off them, so the totals do not drop.
// ---------- Templates from the template maker ----------

// Templates a member builds in the template maker (src/maker/spec.ts, TM6), checked with
// checkTemplate before they are stored. Same limits and rules as saved skins.
const MADE_FONTS = new Set((fontsFile as { groups: { fonts: string[] }[] }).groups.flatMap((g) => g.fonts));

async function listMade(req: Request, env: Env): Promise<Response> {
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  const rows = await env.DB.prepare(`SELECT id, name, updated_at FROM made_templates WHERE user_id = ? ORDER BY updated_at DESC`).bind(user.id).all<{ id: string; name: string; updated_at: string }>();
  return json({ templates: rows.results.map((r) => ({ id: r.id, name: r.name, updated: r.updated_at })), max: MAX_SKINS });
}

async function getMade(req: Request, env: Env, id: string): Promise<Response> {
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  const row = await env.DB.prepare(`SELECT id, name, spec, updated_at FROM made_templates WHERE id = ? AND user_id = ?`).bind(id, user.id).first<{ id: string; name: string; spec: string; updated_at: string }>();
  if (!row) return json({ error: "No such template" }, 404);
  return json({ id: row.id, name: row.name, updated: row.updated_at, spec: JSON.parse(row.spec) });
}

// Body: { name, spec, id? }. With an id, updates that template (it must be the member's own).
async function saveMade(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Log in to save templates" }, 401);
  const text = await req.text();
  if (text.length > MAX_SPEC_BYTES) return json({ error: "That template is too big to save" }, 413);
  let body: { id?: unknown; name?: unknown; spec?: unknown } = {};
  try {
    body = JSON.parse(text) as typeof body;
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  const name = cleanName(body.name);
  if (!name) return json({ error: "Give your template a name" }, 400);
  const bad = checkTemplate(body.spec, MADE_FONTS);
  if (bad) return json({ error: bad }, 400);
  const spec = JSON.stringify(body.spec);
  const at = now();
  if (typeof body.id === "string" && body.id) {
    const owned = await env.DB.prepare(`SELECT id FROM made_templates WHERE id = ? AND user_id = ?`).bind(body.id, user.id).first();
    if (!owned) return json({ error: "No such template" }, 404);
    await env.DB.prepare(`UPDATE made_templates SET name = ?, spec = ?, updated_at = ? WHERE id = ? AND user_id = ?`).bind(name, spec, at, body.id, user.id).run();
    return json({ id: body.id, name, updated: at });
  }
  const count = await env.DB.prepare(`SELECT COUNT(*) AS n FROM made_templates WHERE user_id = ?`).bind(user.id).first<{ n: number }>();
  if ((count?.n ?? 0) >= MAX_SKINS) return json({ error: `You can keep ${MAX_SKINS} templates. Delete one to save another.` }, 409);
  const id = randomToken(12);
  await env.DB.prepare(`INSERT INTO made_templates (id, user_id, name, spec, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)`).bind(id, user.id, name, spec, at, at).run();
  return json({ id, name, updated: at });
}

async function deleteMade(req: Request, env: Env, id: string): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  await env.DB.prepare(`DELETE FROM made_templates WHERE id = ? AND user_id = ?`).bind(id, user.id).run();
  return json({ ok: true });
}

// ---------- Paying for a template (Stripe Managed Payments) ----------

// $5 per template, in cents (Tracey, 2026-12-28). A member's active discount lowers it. Stripe
// charges at least 50 cents, so a lower price is free.
const TEMPLATE_PRICE = 500;
// Taking the "made with MuseWith" credit off adds $1 (Tracey, 2026-12-28).
const NO_CREDIT_PRICE = 100;
const STRIPE_API = "https://api.stripe.com/v1";
const STRIPE_VERSION = "2025-03-31.basil";

function templatePrice(base: number, percent: number): number {
  const cents = Math.round((base * (100 - Math.max(0, Math.min(100, percent)))) / 100);
  return cents < 50 ? 0 : cents;
}

async function stripe(env: Env, method: "GET" | "POST", path: string, form?: Record<string, string>): Promise<{ ok: boolean; data: Record<string, unknown> }> {
  const r = await fetch(`${STRIPE_API}${path}`, {
    method,
    headers: { authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, "stripe-version": STRIPE_VERSION, ...(form ? { "content-type": "application/x-www-form-urlencoded" } : {}) },
    body: form ? new URLSearchParams(form).toString() : undefined,
  });
  return { ok: r.ok, data: (await r.json().catch(() => ({}))) as Record<string, unknown> };
}

// What the buyer still owes for a template as it stands: "none", the whole template ("full",
// $5 or $6), or only the credit removal ("upgrade", $1) when it was bought with the credit on.
async function owed(env: Env, madeId: string, noCredit: boolean): Promise<{ what: "none" | "full" | "upgrade"; base: number }> {
  const row = await env.DB.prepare(`SELECT no_credit FROM made_purchases WHERE made_id = ?`).bind(madeId).first<{ no_credit: number }>();
  if (!row) return { what: "full", base: TEMPLATE_PRICE + (noCredit ? NO_CREDIT_PRICE : 0) };
  if (noCredit && !row.no_credit) return { what: "upgrade", base: NO_CREDIT_PRICE };
  return { what: "none", base: 0 };
}

async function recordPaid(env: Env, madeId: string, userId: string, sessionId: string, amount: number, noCredit: boolean): Promise<void> {
  await env.DB.prepare(
    `INSERT INTO made_purchases (made_id, user_id, session_id, amount, at, no_credit) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (made_id) DO UPDATE SET amount = CASE WHEN session_id = excluded.session_id THEN amount ELSE amount + excluded.amount END, session_id = excluded.session_id, no_credit = MAX(no_credit, excluded.no_credit)`,
  ).bind(madeId, userId, sessionId, amount, now(), noCredit ? 1 : 0).run();
}

async function madeSpec(env: Env, id: string, userId: string): Promise<TemplateSpec | null> {
  const row = await env.DB.prepare(`SELECT spec FROM made_templates WHERE id = ? AND user_id = ?`).bind(id, userId).first<{ spec: string }>();
  return row ? (upgradeTemplate(JSON.parse(row.spec)) as TemplateSpec) : null;
}

// A beta tester's 100% code makes a $0 checkout, which Stripe finishes as "no_payment_required".
function settled(status: unknown): boolean {
  return status === "paid" || status === "no_payment_required";
}

// A checkout session that paid for this member's template.
function sessionPays(s: Record<string, unknown>, madeId: string, userId: string): boolean {
  const meta = (s.metadata ?? {}) as Record<string, string>;
  return s.status === "complete" && settled(s.payment_status) && meta.made_id === madeId && s.client_reference_id === userId;
}

// Starts a Stripe Checkout for one saved template. Answers { paid: true } when it costs nothing
// (the owner, a 100% discount, or already paid), otherwise { url } to send the buyer to.
async function madeCheckout(req: Request, env: Env, id: string): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Log in to buy a template" }, 401);
  const t = await madeSpec(env, id, user.id);
  if (!t) return json({ error: "No such template" }, 404);
  const noCredit = !!t.noCredit;
  const due = await owed(env, id, noCredit);
  if (due.what === "none") return json({ paid: true });
  if (isAdmin(env, user)) {
    await recordPaid(env, id, user.id, "owner", 0, noCredit);
    return json({ paid: true });
  }
  const amount = templatePrice(due.base, (await activeDiscount(env, user.id))?.percent ?? 0);
  if (!amount) {
    await recordPaid(env, id, user.id, "discount", 0, noCredit);
    return json({ paid: true });
  }
  if (!env.STRIPE_SECRET_KEY || !env.STRIPE_TEMPLATE_PRODUCT) return json({ error: "Checkout is not open yet" }, 503);
  const back = `${new URL(req.url).origin}/templates/maker/?made=${encodeURIComponent(id)}`;
  const r = await stripe(env, "POST", "/checkout/sessions", {
    mode: "payment",
    "managed_payments[enabled]": "true",
    "line_items[0][quantity]": "1",
    // Beta testers' one-time codes (Stripe promotion codes, 100% off one template).
    allow_promotion_codes: "true",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][product]": env.STRIPE_TEMPLATE_PRODUCT,
    "line_items[0][price_data][unit_amount]": String(amount),
    client_reference_id: user.id,
    "metadata[made_id]": id,
    "metadata[no_credit]": noCredit ? "1" : "0",
    success_url: `${back}&paid={CHECKOUT_SESSION_ID}`,
    cancel_url: back,
  });
  if (!r.ok || typeof r.data.url !== "string") {
    console.error("stripe checkout", JSON.stringify((r.data.error as Record<string, unknown> | undefined)?.message ?? r.data));
    return json({ error: "Checkout could not start. Please try again." }, 502);
  }
  return json({ url: r.data.url });
}

// The printed code of a paid template, from the copy saved on the account. With ?session=,
// a just finished checkout is checked with Stripe first, so the buyer never waits on the webhook.
async function madeCode(req: Request, env: Env, id: string): Promise<Response> {
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Log in to get the code" }, 401);
  const t = await madeSpec(env, id, user.id);
  if (!t) return json({ error: "No such template" }, 404);
  const noCredit = !!t.noCredit;
  let due = await owed(env, id, noCredit);
  const session = new URL(req.url).searchParams.get("session") ?? "";
  if (due.what !== "none" && /^cs_[\w]{8,200}$/.test(session) && env.STRIPE_SECRET_KEY) {
    const s = await stripe(env, "GET", `/checkout/sessions/${session}`);
    if (s.ok && sessionPays(s.data, id, user.id)) {
      await recordPaid(env, id, user.id, session, Number(s.data.amount_total ?? 0), ((s.data.metadata ?? {}) as Record<string, string>).no_credit === "1");
      due = await owed(env, id, noCredit);
    }
  }
  if (due.what !== "none") return json({ error: "This template is not paid for yet", price: templatePrice(due.base, (await activeDiscount(env, user.id))?.percent ?? 0), upgrade: due.what === "upgrade" }, 402);
  if (checkTemplate(t, MADE_FONTS)) return json({ error: "This template needs fixing in the maker first" }, 400);
  const p = printTemplate(t);
  return json({ code: p.code, memberList: p.memberList ?? null });
}

// Stripe tells us about finished checkouts here. The signature is checked with the webhook
// secret (HMAC SHA-256 over "timestamp.body", within 5 minutes), as Stripe documents.
async function stripeWebhook(req: Request, env: Env): Promise<Response> {
  if (!env.STRIPE_WEBHOOK_SECRET) return json({ error: "Not set up" }, 503);
  const body = await req.text();
  if (!(await stripeSigned(body, req.headers.get("stripe-signature") ?? "", env.STRIPE_WEBHOOK_SECRET))) return json({ error: "Bad signature" }, 400);
  let event: { type?: string; data?: { object?: Record<string, unknown> } } = {};
  try {
    event = JSON.parse(body) as typeof event;
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  const s = event.data?.object ?? {};
  if ((event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") && settled(s.payment_status)) {
    const madeId = String(((s.metadata ?? {}) as Record<string, string>).made_id ?? "");
    const userId = String(s.client_reference_id ?? "");
    if (madeId && userId) {
      const owned = await env.DB.prepare(`SELECT id FROM made_templates WHERE id = ? AND user_id = ?`).bind(madeId, userId).first();
      if (owned) await recordPaid(env, madeId, userId, String(s.id ?? ""), Number(s.amount_total ?? 0), ((s.metadata ?? {}) as Record<string, string>).no_credit === "1");
    }
  }
  return json({ received: true });
}

async function stripeSigned(body: string, header: string, secret: string): Promise<boolean> {
  const parts = header.split(",").map((x) => x.split("="));
  const t = parts.find(([k]) => k === "t")?.[1] ?? "";
  const sigs = parts.filter(([k]) => k === "v1").map(([, v]) => v ?? "");
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`${t}.${body}`)));
  const hex = [...mac].map((b) => b.toString(16).padStart(2, "0")).join("");
  return sigs.some((s) => s.length === hex.length && [...s].reduce((d, c, i) => d | (c.charCodeAt(0) ^ hex.charCodeAt(i)), 0) === 0);
}

async function deleteAccount(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  await env.DB.batch([
    env.DB.prepare(`DELETE FROM favorites WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM skins WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM made_templates WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM made_purchases WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM affiliate_requests WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM copies_cleared WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM user_flags WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`UPDATE copies SET user_id = NULL WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM sessions WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM identities WHERE user_id = ?`).bind(user.id),
    env.DB.prepare(`DELETE FROM users WHERE id = ?`).bind(user.id),
  ]);
  return json({ ok: true }, 200, { "set-cookie": setCookie(SESSION_COOKIE, "", 0) });
}

// ---------- Saved skins ----------

// A skin's spec is checked against the theme spec schema (src/spec/schema.ts), so only a
// shape the builder could make is stored. Pictures from the member's device are never sent:
// the builder drops them first, and the schema only takes https image addresses.
const MAX_SKINS = 25;
const MAX_SPEC_BYTES = 200_000;
const SKIN_NAME = 60;

function cleanName(v: unknown): string {
  return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, SKIN_NAME) : "";
}

async function listSkins(req: Request, env: Env): Promise<Response> {
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  const rows = await env.DB.prepare(`SELECT id, name, updated_at FROM skins WHERE user_id = ? ORDER BY updated_at DESC`).bind(user.id).all<{ id: string; name: string; updated_at: string }>();
  return json({ skins: rows.results.map((r) => ({ id: r.id, name: r.name, updated: r.updated_at })), max: MAX_SKINS });
}

async function getSkin(req: Request, env: Env, id: string): Promise<Response> {
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  const row = await env.DB.prepare(`SELECT id, name, spec, updated_at FROM skins WHERE id = ? AND user_id = ?`).bind(id, user.id).first<{ id: string; name: string; spec: string; updated_at: string }>();
  if (!row) return json({ error: "No such skin" }, 404);
  // Skins saved by an older builder move to the current spec version on every read. The notes
  // say what changed, and the page shows them once.
  let spec: unknown = JSON.parse(row.spec);
  let notes: string[] = [];
  try {
    ({ spec, notes } = migrate(spec, LIBRARY));
  } catch {
    // A spec this Worker can't read goes back as stored. The page says it can't open it.
  }
  return json({ id: row.id, name: row.name, updated: row.updated_at, spec, notes });
}

// Body: { name, spec, id? }. With an id, updates that skin (it must be the member's own).
async function saveSkin(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Log in to save skins" }, 401);
  const text = await req.text();
  if (text.length > MAX_SPEC_BYTES) return json({ error: "That skin is too big to save" }, 413);
  let body: { id?: unknown; name?: unknown; spec?: unknown } = {};
  try {
    body = JSON.parse(text) as typeof body;
  } catch {
    return json({ error: "Bad request" }, 400);
  }
  const name = cleanName(body.name);
  if (!name) return json({ error: "Give your skin a name" }, 400);
  let upgraded: unknown;
  try {
    upgraded = migrate(body.spec, LIBRARY).spec;
  } catch (e) {
    return json({ error: e instanceof MigrateError ? e.message : "This skin has a setting the builder can't save" }, 400);
  }
  const parsed = themeSpecSchema.safeParse(upgraded);
  if (!parsed.success) return json({ error: "This skin has a setting the builder can't save", detail: parsed.error.issues[0]?.path.join(".") ?? "" }, 400);
  const spec = JSON.stringify(parsed.data);
  const at = now();
  if (typeof body.id === "string" && body.id) {
    const owned = await env.DB.prepare(`SELECT id FROM skins WHERE id = ? AND user_id = ?`).bind(body.id, user.id).first();
    if (!owned) return json({ error: "No such skin" }, 404);
    await env.DB.prepare(`UPDATE skins SET name = ?, spec = ?, updated_at = ? WHERE id = ? AND user_id = ?`).bind(name, spec, at, body.id, user.id).run();
    return json({ id: body.id, name, updated: at });
  }
  const count = await env.DB.prepare(`SELECT COUNT(*) AS n FROM skins WHERE user_id = ?`).bind(user.id).first<{ n: number }>();
  if ((count?.n ?? 0) >= MAX_SKINS) return json({ error: `You can keep ${MAX_SKINS} skins. Delete one to save another.` }, 409);
  const id = randomToken(12);
  await env.DB.prepare(`INSERT INTO skins (id, user_id, name, spec, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)`).bind(id, user.id, name, spec, at, at).run();
  return json({ id, name, updated: at });
}

async function deleteSkin(req: Request, env: Env, id: string): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not logged in" }, 401);
  await env.DB.prepare(`DELETE FROM skins WHERE id = ? AND user_id = ?`).bind(id, user.id).run();
  return json({ ok: true });
}

// ---------- Setup check ----------

// Says which login settings the live site can see: yes or no only, never a value. Setting
// names are listed so a misspelled one shows up. musewith.app/api/health
async function health(req: Request, env: Env): Promise<Response> {
  const has = (v: unknown) => typeof v === "string" && v.trim().length > 0;
  return json({
    database: !!env.DB,
    discordClientId: has(env.DISCORD_CLIENT_ID),
    discordClientSecret: has(env.DISCORD_CLIENT_SECRET),
    googleClientId: has(env.GOOGLE_CLIENT_ID),
    googleClientSecret: has(env.GOOGLE_CLIENT_SECRET),
    adminEmails: has(env.ADMIN_EMAILS),
    // How many owner emails the setting holds, and whether each looks like an email. Never the emails.
    adminEmailCount: adminList(env).length,
    adminEmailsLookValid: adminList(env).length > 0 && adminList(env).every((e) => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(e)),
    // Characters outside plain email text, like curly quotes. A sign the setting was pasted from a notes app.
    adminEmailsHaveOddCharacters: /[^\x21-\x7E\s]/.test(env.ADMIN_EMAILS ?? ""),
    // About the person viewing this page only: "none" (not logged in), "member" or "owner".
    yourLogin: await (async () => {
      const u = await currentUser(req, env);
      return !u ? "none" : isAdmin(env, u) ? "owner" : "member";
    })(),
    settingNames: Object.keys(env).sort(),
  });
}

// ---------- Discounts ----------

// The member's discount right now, or null. An ended discount counts as none.
async function activeDiscount(env: Env, userId: string): Promise<{ percent: number; until: string | null } | null> {
  const f = await env.DB.prepare(`SELECT discount_percent, discount_until FROM user_flags WHERE user_id = ? AND discount_percent > 0`)
    .bind(userId)
    .first<{ discount_percent: number; discount_until: string | null }>();
  if (!f || (f.discount_until && f.discount_until < now())) return null;
  return { percent: f.discount_percent, until: f.discount_until };
}

// ---------- Tracey's numbers ----------

// The owner emails from the ADMIN_EMAILS setting. Forgiving on purpose: commas, semicolons,
// spaces or new lines between emails, and stray quotes or <> around them, all work.
function adminList(env: Env): string[] {
  return (env.ADMIN_EMAILS ?? "")
    // Invisible characters (zero-width spaces, byte order marks) go first.
    .replace(/[\u200B-\u200D\u2060\uFEFF]/g, "")
    .split(/[\s,;]+/)
    .map((s) => s.replace(/^(mailto:)?["'<\u2018\u2019\u201C\u201D]+|["'>\u2018\u2019\u201C\u201D.]+$/gi, "").trim().toLowerCase())
    .filter(Boolean);
}

function isAdmin(env: Env, user: User): boolean {
  return adminList(env).includes(user.email.toLowerCase());
}

async function stats(req: Request, env: Env): Promise<Response> {
  const user = await ownerOr403(req, env);
  if (user instanceof Response) return user;
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  const templates = await env.DB.prepare(
    `SELECT slug,
            COUNT(*) AS copies,
            SUM(CASE WHEN at >= ?1 THEN 1 ELSE 0 END) AS copies_30d,
            COUNT(DISTINCT user_id) AS members,
            (SELECT COUNT(*) FROM favorites f WHERE f.slug = c.slug) AS saves,
            (SELECT COUNT(*) FROM lite_copies l WHERE l.slug = c.slug) AS lite
       FROM copies c GROUP BY slug
     UNION ALL
     SELECT slug, 0, 0, 0, COUNT(*), 0 FROM favorites WHERE slug NOT IN (SELECT slug FROM copies) GROUP BY slug
     ORDER BY copies DESC`,
  )
    .bind(since)
    .all();
  const people = await env.DB.prepare(`SELECT COUNT(*) AS members, SUM(CASE WHEN created_at >= ? THEN 1 ELSE 0 END) AS new_30d FROM users`)
    .bind(since)
    .first();
  return json({ templates: templates.results, people });
}

// ---------- Managing members (/admin/) ----------

// The owner's account, or a 403 that says why: not logged in, or not on the owner list.
async function ownerOr403(req: Request, env: Env): Promise<User | Response> {
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Not allowed: not logged in" }, 403);
  if (!isAdmin(env, user)) return json({ error: "Not allowed: this account's email is not in ADMIN_EMAILS" }, 403);
  return user;
}

// Every member, newest first, with what they saved and copied and any ban or discount.
// ?q= narrows by name or email.
async function adminUsers(req: Request, env: Env): Promise<Response> {
  const owner = await ownerOr403(req, env);
  if (owner instanceof Response) return owner;
  const q = (new URL(req.url).searchParams.get("q") ?? "").trim().toLowerCase().slice(0, 100);
  const like = `%${q.replace(/[\\%_]/g, (c) => "\\" + c)}%`;
  const rows = await env.DB.prepare(
    `SELECT u.id, u.name, u.email, u.created_at, u.last_login,
            (SELECT GROUP_CONCAT(provider) FROM identities i WHERE i.user_id = u.id) AS logins,
            (SELECT COUNT(*) FROM favorites f WHERE f.user_id = u.id) AS saves,
            (SELECT COUNT(*) FROM copies c WHERE c.user_id = u.id) AS copies,
            g.banned_at, g.ban_reason, g.discount_percent, g.discount_until, g.discount_note
       FROM users u LEFT JOIN user_flags g ON g.user_id = u.id
      WHERE ?1 = '' OR LOWER(u.name) LIKE ?2 ESCAPE '\\' OR LOWER(u.email) LIKE ?2 ESCAPE '\\'
      ORDER BY u.created_at DESC LIMIT 500`,
  )
    .bind(q, like)
    .all<Record<string, unknown> & { email: string }>();
  const admins = adminList(env);
  return json({ users: rows.results.map((r) => ({ ...r, admin: admins.includes(r.email.toLowerCase()) })) });
}

// One change to one member: ban, unban, set a discount or end it.
// Body: { id, action: "ban" | "unban" | "discount" | "end-discount", reason?, percent?, until? }
async function adminChange(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const admin = await ownerOr403(req, env);
  if (admin instanceof Response) return admin;
  let b: { id?: unknown; action?: unknown; reason?: unknown; percent?: unknown; until?: unknown } = {};
  try {
    b = (await req.json()) as typeof b;
  } catch {}
  const id = typeof b.id === "string" ? b.id : "";
  const target = await env.DB.prepare(`SELECT id, email, name, created_at FROM users WHERE id = ?`).bind(id).first<User>();
  if (!target) return json({ error: "No such member" }, 404);
  const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const t = now();
  const ensure = env.DB.prepare(`INSERT OR IGNORE INTO user_flags (user_id, updated_at) VALUES (?, ?)`).bind(id, t);
  const log = (action: string, detail: string) =>
    env.DB.prepare(`INSERT INTO admin_log (at, admin_email, user_id, action, detail) VALUES (?, ?, ?, ?, ?)`).bind(t, admin.email, id, action, detail);

  switch (b.action) {
    case "ban": {
      if (isAdmin(env, target)) return json({ error: "Admin accounts can't be banned." }, 400);
      const reason = text(b.reason, 300);
      await env.DB.batch([
        ensure,
        env.DB.prepare(`UPDATE user_flags SET banned_at = ?, ban_reason = ?, updated_at = ? WHERE user_id = ?`).bind(t, reason, t, id),
        // Logs them out everywhere at once.
        env.DB.prepare(`DELETE FROM sessions WHERE user_id = ?`).bind(id),
        log("ban", reason),
      ]);
      break;
    }
    case "unban":
      await env.DB.batch([ensure, env.DB.prepare(`UPDATE user_flags SET banned_at = NULL, ban_reason = NULL, updated_at = ? WHERE user_id = ?`).bind(t, id), log("unban", "")]);
      break;
    case "discount": {
      const percent = Number(b.percent);
      if (!Number.isInteger(percent) || percent < 1 || percent > 100) return json({ error: "The discount must be a whole number from 1 to 100." }, 400);
      // A date like 2027-01-31 means the discount lasts through the end of that day (UTC).
      const day = text(b.until, 10);
      if (day && !/^\d{4}-\d{2}-\d{2}$/.test(day)) return json({ error: "The end date must look like 2027-01-31." }, 400);
      const until = day ? `${day}T23:59:59.999Z` : null;
      if (until && until < t) return json({ error: "The end date is already past." }, 400);
      const note = text(b.reason, 200);
      await env.DB.batch([
        ensure,
        env.DB.prepare(`UPDATE user_flags SET discount_percent = ?, discount_until = ?, discount_note = ?, updated_at = ? WHERE user_id = ?`).bind(percent, until, note, t, id),
        log("discount", `${percent}%${until ? ` until ${day}` : " permanent"}${note ? `: ${note}` : ""}`),
      ]);
      break;
    }
    case "end-discount":
      await env.DB.batch([
        ensure,
        env.DB.prepare(`UPDATE user_flags SET discount_percent = NULL, discount_until = NULL, discount_note = NULL, updated_at = ? WHERE user_id = ?`).bind(t, id),
        log("end-discount", ""),
      ]);
      break;
    default:
      return json({ error: "Unknown action" }, 400);
  }
  return json({ ok: true });
}

// ---------- Affiliation requests (Tracey, 2026-12-09) ----------
// From the form on /affiliates/. Only logged-in members can send one (the page says so).
// Each request is kept in affiliate_requests and emailed to AFFILIATE_EMAIL_TO, with the
// member's own email as Reply-To, so Tracey answers straight from her inbox.

const AFFILIATE_DAILY_LIMIT = 3;

function webLink(v: unknown, max = 300): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  if (!t || t.length > max) return null;
  try {
    const u = new URL(t);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

// Plain text from a member: control characters out, length capped.
function plain(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim().slice(0, max) : "";
}

async function affiliateRequest(req: Request, env: Env): Promise<Response> {
  if (!sameOrigin(req)) return json({ error: "Forbidden" }, 403);
  const user = await currentUser(req, env);
  if (!user) return json({ error: "Please log in to your MuseWith account first. Only members can request an affiliation." }, 401);
  let b: Record<string, unknown> = {};
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {}
  const name = plain(b.name, 80).replace(/\s+/g, " ");
  const site = webLink(b.site);
  const button = webLink(b.button);
  const note = plain(b.note, 1000);
  if (!name) return json({ error: "Please add your name." }, 400);
  if (!site) return json({ error: "Please add your site's full link, starting with https://" }, 400);
  if (!button) return json({ error: "Please add your button's image link, starting with https://" }, 400);
  if (b.member !== true || b.shows !== true) return json({ error: "Please confirm both rules: you're a member, and your site shows our button." }, 400);
  const since = new Date(Date.now() - 86400000).toISOString();
  const recent = await env.DB.prepare(`SELECT COUNT(*) AS n FROM affiliate_requests WHERE user_id = ? AND at > ?`).bind(user.id, since).first<{ n: number }>();
  if ((recent?.n ?? 0) >= AFFILIATE_DAILY_LIMIT) return json({ error: "You've sent a few requests today. Please wait a day and try again." }, 429);
  const at = now();
  const row = await env.DB.prepare(`INSERT INTO affiliate_requests (user_id, name, site, button, note, at) VALUES (?, ?, ?, ?, ?, ?) RETURNING id`)
    .bind(user.id, name, site, button, note || null, at)
    .first<{ id: number }>();
  const id = row?.id ?? 0;
  if (env.AFFILIATE_MAIL && env.AFFILIATE_EMAIL_TO) {
    try {
      const body = [
        `New affiliation request on MuseWith.`,
        ``,
        `Name: ${name}`,
        `Site: ${site}`,
        `Button: ${button}`,
        `Member account: ${user.name} <${user.email}>, joined ${user.created_at.slice(0, 10)}`,
        `Note: ${note || "(none)"}`,
        ``,
        `They confirmed they are a member and that their site shows a MuseWith button.`,
        `Reply to this email to answer them. All requests: https://musewith.app/admin/`,
      ].join("\n");
      const raw = mimeText({
        from: "MuseWith Affiliates <affiliates@musewith.app>",
        to: env.AFFILIATE_EMAIL_TO,
        replyTo: user.email,
        subject: `Affiliation request: ${name}`,
        body,
      });
      await env.AFFILIATE_MAIL.send(new EmailMessage("affiliates@musewith.app", env.AFFILIATE_EMAIL_TO, raw));
      await env.DB.prepare(`UPDATE affiliate_requests SET emailed = 1 WHERE id = ?`).bind(id).run();
    } catch (e) {
      // The request is kept either way, so it still shows on /admin/.
      console.error("affiliate-email", e);
    }
  }
  return json({ ok: true });
}

// A plain text email, as Cloudflare's send_email binding wants it: raw MIME. Header words
// outside ASCII are encoded, the body is base64 so any character survives.
function mimeText(m: { from: string; to: string; replyTo: string; subject: string; body: string }): string {
  const b64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));
  const header = (s: string) => (/^[\x20-\x7E]*$/.test(s) ? s : `=?UTF-8?B?${b64(s)}?=`);
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");
  const body = b64(m.body).replace(/.{76}/g, "$&\r\n");
  return [
    `From: ${m.from}`,
    `To: ${oneLine(m.to)}`,
    `Reply-To: ${oneLine(m.replyTo)}`,
    `Subject: ${header(oneLine(m.subject))}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${randomToken(12)}@musewith.app>`,
    `MIME-Version: 1.0`,
    `Content-Type: text/plain; charset=utf-8`,
    `Content-Transfer-Encoding: base64`,
    ``,
    body,
  ].join("\r\n");
}

async function adminAffiliates(req: Request, env: Env): Promise<Response> {
  const owner = await ownerOr403(req, env);
  if (owner instanceof Response) return owner;
  const rows = await env.DB.prepare(
    `SELECT a.id, a.name, a.site, a.button, a.note, a.at, a.emailed, u.name AS member, u.email
       FROM affiliate_requests a LEFT JOIN users u ON u.id = a.user_id
      ORDER BY a.at DESC LIMIT 200`,
  ).all();
  return json({ requests: rows.results });
}
