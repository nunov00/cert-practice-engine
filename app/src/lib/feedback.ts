// Only screened, confirmed comments leave the browser. Keep the same screen in
// the form and API. Recheck it against the shared service when filters change.
export function screenExample(value: string): string {
    const cleaned=value.normalize('NFKC').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g,' ').trim()
      .replace(/(?:https?:\/\/|www\.)[^\s]+/gi,'[link removed]')
      .replace(/[^\s@]+\s*@\s*[^\s@]+/gu,'[email removed]')
      .replace(/(?:\+?\d[\s().-]*){7,}/gu,'[number removed] ')
      .replace(/@[a-z\d_.-]{2,}/ig,'[handle removed]')
      .replace(/\b(password|passcode|secret|token|key)\s*[=:]\s*\S+/ig,'[secret removed]')
      .replace(/[\da-z_=-]{32,}/ig,'[long code removed]').trim();
    return cleaned
      .replace(/\b(?:my name is|i am called|call me)\s+\p{L}+(?:[ \t]+\p{Lu}\p{L}+)?/giu,'[name removed]')
      .replace(/\b(?:[a-z0-9._%+-]+)\s+(?:at|\[at\])\s+[a-z0-9.-]+\s+(?:dot|\[dot\])\s+[a-z]{2,}\b/ig,'[email removed]');
  }

export const CATEGORIES = [
  { id: "idea", category: "Feature", label: "Idea or suggestion" },
  { id: "problem", category: "Bug", label: "Something isn't working" },
  { id: "question", category: "Bug", label: "A question looks wrong" },
  { id: "praise", category: "Praise", label: "Something I liked" },
  { id: "other", category: "Other", label: "Something else" },
] as const;
export type Category = (typeof CATEGORIES)[number]["id"];

export const MIN_MESSAGE = 1;
export const MAX_MESSAGE = 500;

/** Whole-site cap per UTC day. Keeps D1 writes tiny even under abuse (Free: 100,000 a day per account). */
export const DAILY_CAP = 200;
/** Messages one visitor can send per UTC day (owner's choice, 2026-10-13). */
export const VISITOR_DAILY_LIMIT = 5;

export interface FeedbackInput {
  category: (typeof CATEGORIES)[number]["category"];
  text: string;
  ref: string;
}

export type Parsed = { ok: true; value: FeedbackInput } | { ok: true; spam: true } | { ok: false; error: string };

/** Validates a submission. A filled honeypot field is reported as spam so the caller can drop it quietly. */
export function parseFeedback(body: unknown): Parsed {
  if (!body || typeof body !== "object") return { ok: false, error: "Send a JSON object." };
  const b = body as Record<string, unknown>;
  if (typeof b.website === "string" && b.website.trim() !== "") return { ok: true, spam: true };

  const category = CATEGORIES.find((c) => c.id === b.category)?.category;
  if (!category) return { ok: false, error: "Pick a category." };
  if (typeof b.ref !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(b.ref)) {
    return { ok: false, error: "Please reload the feedback page and preview your message." };
  }
  const text = b.text;
  if (typeof text !== "string" || !text.trim() || text.length > MAX_MESSAGE || screenExample(text) !== text) {
    return { ok: false, error: "Edit and preview your message again before sending." };
  }
  return { ok: true, value: { category, text, ref: b.ref } };
}

/** Only for the local Back to practice link. Never attach this path to a report. */
export function cleanPage(page: unknown): string | null {
  if (typeof page !== "string" || !page.startsWith("/") || page.startsWith("//")) return null;
  const path = page.split(/[?#]/)[0] ?? "";
  if (!/^\/[\w\-./]*$/.test(path)) return null;
  return path.slice(0, 200);
}

// ---- Storage (Cloudflare D1) ----

/** The slice of D1's API we use, so tests can pass a fake. */
export interface Db {
  prepare(sql: string): Stmt;
  batch(statements: Stmt[]): Promise<unknown>;
}
export interface Stmt {
  bind(...values: unknown[]): Stmt;
  run(): Promise<{ meta?: { changes?: number } }>;
  all<T>(): Promise<{ results: T[] }>;
  first<T>(): Promise<T | null>;
}

const SCHEMA = [
  // Leave the pre-existing feedback archive untouched.
  // Per-visitor daily limit without keeping IP addresses: a visitor is
  // SHA-256(today's random salt + IP). Both tables only ever hold today's rows;
  // once yesterday's salt is deleted, yesterday's hashes can't be linked to anyone.
  `CREATE TABLE IF NOT EXISTS feedback_salt (day TEXT PRIMARY KEY, salt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS feedback_quota (
    day TEXT NOT NULL,
    visitor TEXT NOT NULL,
    n INTEGER NOT NULL,
    PRIMARY KEY (day, visitor)
  )`,
];

// Created on first use, so a deploy needs no migration step (once per isolate).
let schemaReady: Promise<unknown> | null = null;
export function ensureSchema(db: Db): Promise<unknown> {
  schemaReady ??= db.batch(SCHEMA.map((s) => db.prepare(s))).catch((err) => {
    schemaReady = null;
    throw err;
  });
  return schemaReady;
}

/** For tests: forget that the schema was created. */
export function resetSchemaCache() {
  schemaReady = null;
}

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function randomHex(bytes: number): string {
  return [...crypto.getRandomValues(new Uint8Array(bytes))].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Today's anonymous visitor id. The IP goes into the hash and nowhere else. */
async function visitorId(db: Db, day: string, ip: string): Promise<string> {
  await db.batch([
    db.prepare("DELETE FROM feedback_salt WHERE day <> ?").bind(day),
    db.prepare("DELETE FROM feedback_quota WHERE day <> ?").bind(day),
    db.prepare("INSERT OR IGNORE INTO feedback_salt (day, salt) VALUES (?, ?)").bind(day, randomHex(32)),
  ]);
  const row = await db.prepare("SELECT salt FROM feedback_salt WHERE day = ?").bind(day).first<{ salt: string }>();
  if (!row?.salt) throw new Error("Quota unavailable");
  return sha256Hex(`${row.salt}:${ip}`);
}

export type QuotaResult = "allowed" | "daily-cap" | "visitor-limit";

/**
 * Count a submission once even if the response gets lost. Use today's salted
 * visitor key with a hashed suffix for each random retry reference. Also
 * count unsuffixed counters from before rollout for the rest of the UTC day.
 */
export async function reserveFeedback(db: Db, ref: string, now: Date, ip: string): Promise<QuotaResult> {
  await ensureSchema(db);
  const day = now.toISOString().slice(0, 10);
  const visitor = await visitorId(db, day, ip);
  const key = visitor + ":" + await sha256Hex(visitor + ":" + ref);
  // One conditional insert prevents simultaneous sends from exceeding either cap.
  const row = await db.prepare(
    `INSERT OR IGNORE INTO feedback_quota (day, visitor, n)
     SELECT ?, ?, 1 WHERE
       (SELECT COALESCE(SUM(n), 0) FROM feedback_quota WHERE day = ?) < ? AND
       (SELECT COALESCE(SUM(n), 0) FROM feedback_quota
        WHERE day = ? AND (visitor = ? OR visitor GLOB ?)) < ?
     RETURNING n`
  ).bind(day, key, day, DAILY_CAP, day, visitor, visitor + ":*", VISITOR_DAILY_LIMIT).first<{ n: number }>();
  if (row) return "allowed";
  const check = await db.prepare(
    "SELECT MAX(visitor = ?) AS retry, SUM(n) AS total FROM feedback_quota WHERE day = ?"
  ).bind(key, day).first<{ retry: number; total: number }>();
  if (check?.retry) return "allowed";
  return (check?.total ?? 0) >= DAILY_CAP ? "daily-cap" : "visitor-limit";
}
