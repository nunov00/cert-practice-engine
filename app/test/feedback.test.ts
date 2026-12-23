import { test } from "node:test";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import assert from "node:assert/strict";
import {
  DAILY_CAP,
  VISITOR_DAILY_LIMIT,
  cleanPage,
  parseFeedback,
  resetSchemaCache,
  reserveFeedback,
  screenExample,
  type Db,
  type Stmt,
} from "../src/lib/feedback.ts";

import { allowedOrigin, KNOWMARK_ORIGIN, submitFeedback } from "../src/lib/feedback-submit.ts";

// D1 stand-in backed by Node's built-in SQLite, so the real SQL runs in tests.
function sqliteDb() {
  const sqlite = new DatabaseSync(":memory:");
  const stmt = (q: string, args: unknown[] = []): Stmt => ({
    bind: (...v) => stmt(q, v),
    async run() {
      const r = sqlite.prepare(q).run(...(args as SQLInputValue[]));
      return { meta: { changes: Number(r.changes) } };
    },
    async all<T>() {
      return { results: sqlite.prepare(q).all(...(args as SQLInputValue[])) as T[] };
    },
    async first<T>() {
      return (sqlite.prepare(q).get(...(args as SQLInputValue[])) ?? null) as T | null;
    },
  });
  const db: Db = {
    prepare: (q) => stmt(q),
    async batch(list) {
      for (const s of list) await s.run();
      return [];
    },
  };
  return { db, sqlite };
}

const now = new Date("2026-10-13T10:00:00Z");
const ip = "203.0.113.7";
const ref = crypto.randomUUID();
const sample = { category: "idea", text: "More practice please", ref };
const wire = { category: "Feature", text: sample.text, ref } as const;
const token = () => Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64url");

test("preview and API exclude contact details, study history and page URLs", () => {
  const clean = screenExample("Contact name@example.com on https://example.invalid/x and call +123456789");
  assert.equal(clean, "Contact [email removed] on [link removed] and call [number removed]");
  assert.ok(!screenExample("my name is Example Person").includes("Example"));
  assert.deepEqual(parseFeedback({ ...sample, text: clean, page: "/exams/example", history: [1] }),
    { ok: true, value: { ...wire, text: clean } });
  for (const [category, expected] of [["idea", "Feature"], ["problem", "Bug"], ["question", "Bug"], ["praise", "Praise"], ["other", "Other"]]) {
    assert.deepEqual(parseFeedback({ ...sample, category }), { ok: true, value: { ...wire, category: expected } });
  }
});

test("rejects stale clients, malformed references and unscreened messages; preserves the honeypot", () => {
  for (const invalid of [null, { category: "idea", message: "old form" }, { ...sample, category: "nope" },
    { ...sample, ref: "wrong" }, { ...sample, text: " " }, { ...sample, text: ".".repeat(501) },
    { ...sample, text: "Contact name@example.com" }]) assert.equal(parseFeedback(invalid).ok, false);
  assert.equal(parseFeedback({ ...sample, text: ".".repeat(500) }).ok, true);
  assert.deepEqual(parseFeedback({ ...sample, website: "spam.example" }), { ok: true, spam: true });
});

test("cleanPage drops anything that isn't a same-site path", () => {
  assert.equal(cleanPage("https://evil.example/x"), null);
  assert.equal(cleanPage("//evil.example/x"), null);
  assert.equal(cleanPage("/a b"), null);
  assert.equal(cleanPage(42), null);
  assert.equal(cleanPage("/exams/cissp/drill/d1"), "/exams/cissp/drill/d1");
});

test("only the production form can submit, never another site or a preview", () => {
  const request = (site: string, origin?: string) =>
    new Request(site + "/api/feedback", { method: "POST", headers: origin ? { origin } : {} });
  assert.equal(allowedOrigin(request(KNOWMARK_ORIGIN, KNOWMARK_ORIGIN)), true);
  assert.equal(allowedOrigin(request(KNOWMARK_ORIGIN)), false);
  assert.equal(allowedOrigin(request(KNOWMARK_ORIGIN, "https://other.invalid")), false);
  assert.equal(allowedOrigin(request("https://preview.invalid", KNOWMARK_ORIGIN)), false);
});

test("sends a fixed payload and destination, counts retries once and preserves legacy D1", async () => {
  resetSchemaCache();
  const { db, sqlite } = sqliteDb();
  sqlite.exec("CREATE TABLE feedback(message TEXT); INSERT INTO feedback VALUES ('older fictional comment')");
  const calls: Request[] = [];
  const secret = token();
  const send: typeof fetch = async (url, init) => {
    calls.push(new Request(url, init));
    if (calls.length === 1) throw new Error("Lost response");
    return Response.json({ saved: true });
  };
  const submit = () => submitFeedback(db, wire, secret, now, ip, send);
  assert.equal(await submit(), "unavailable");
  assert.equal(await submit(), "saved");
  assert.equal(calls.length, 2);
  for (const req of calls) {
    assert.equal(req.url, "https://feedback-shared.vitoria-nuno.chatgpt.site/api/knowmark/submit");
    assert.equal(req.method, "POST");
    assert.equal(req.credentials, "omit");
    assert.equal(req.redirect, "manual");
    assert.deepEqual([...req.headers.keys()].sort(), ["content-type", "origin", "x-feedback-submit"]);
    assert.equal(req.headers.get("origin"), KNOWMARK_ORIGIN);
    assert.ok(req.headers.get("x-feedback-submit") === secret);
    assert.deepEqual(await req.json(), wire);
  }
  assert.deepEqual(sqlite.prepare("SELECT * FROM feedback").all().map(row => row.message), ["older fictional comment"]);
  assert.equal(sqlite.prepare("SELECT SUM(n) AS n FROM feedback_quota").get()?.n, 1);
  const local = JSON.stringify(["feedback_quota", "feedback_salt"].map(table => sqlite.prepare("SELECT * FROM " + table).all()));
  for (const excluded of [ip, wire.text, wire.ref, secret]) assert.ok(!local.includes(excluded));
});

test("a missing grant or failed response never reports success or writes a local comment", async () => {
  resetSchemaCache();
  const { db, sqlite } = sqliteDb();
  let called = false;
  for (const value of [undefined, "", "invalid"]) {
    assert.equal(await submitFeedback(db, wire, value, now, ip, async () => {
      called = true;
      return Response.json({ saved: true });
    }), "unavailable");
  }
  assert.equal(called, false);
  for (const status of [200, 201, 302, 400, 403, 429, 503]) {
    const send = async () => Response.json({ saved: status !== 200 }, { status });
    const expected = status === 400 ? "declined" : status === 429 ? "busy" : "unavailable";
    assert.equal(await submitFeedback(db, wire, token(), now, ip, send), expected);
  }
  assert.equal(sqlite.prepare("SELECT name FROM sqlite_master WHERE name='feedback'").get(), undefined);
});

test("visitor limits count unique messages, allow the last retry, and reset next UTC day", async () => {
  resetSchemaCache();
  const { db, sqlite } = sqliteDb();
  const reserve = (address = ip, id: string = crypto.randomUUID(), time = now) => reserveFeedback(db, id, time, address);
  for (let i = 1; i < VISITOR_DAILY_LIMIT; i++) assert.equal(await reserve(), "allowed");
  assert.equal(await reserve(ip, ref), "allowed");
  assert.equal(await reserve(ip, ref), "allowed");
  assert.equal(await reserve(), "visitor-limit");
  assert.equal(await reserve("198.51.100.2"), "allowed");
  const tomorrow = new Date("2026-10-14T00:00:01Z");
  assert.equal(await reserve(ip, ref, tomorrow), "allowed");
  assert.deepEqual(sqlite.prepare("SELECT DISTINCT day FROM feedback_salt UNION SELECT DISTINCT day FROM feedback_quota")
    .all().map(row => row.day), ["2026-10-14"]);
});

test("old daily counters still count on transition day", async () => {
  resetSchemaCache();
  const { db, sqlite } = sqliteDb();
  await reserveFeedback(db, ref, now, ip);
  sqlite.exec("UPDATE feedback_quota SET visitor = substr(visitor, 1, 64), n = 5");
  assert.equal(await reserveFeedback(db, crypto.randomUUID(), now, ip), "visitor-limit");
});

test("the site cap survives simultaneous requests and removal of historical rows", async () => {
  resetSchemaCache();
  const { db, sqlite } = sqliteDb();
  sqlite.exec("CREATE TABLE feedback(message TEXT); INSERT INTO feedback VALUES ('test')");
  const attempts = await Promise.all(Array.from({ length: DAILY_CAP + 2 }, (_, index) =>
    reserveFeedback(db, crypto.randomUUID(), now, "fictional-" + index)));
  assert.equal(attempts.filter(result => result === "allowed").length, DAILY_CAP);
  assert.equal(attempts.filter(result => result === "daily-cap").length, 2);
  sqlite.exec("DELETE FROM feedback");
  assert.equal(await reserveFeedback(db, crypto.randomUUID(), now, ip), "daily-cap");
});
