import { reserveFeedback, type Db, type FeedbackInput, type QuotaResult } from "./feedback.ts";

export const KNOWMARK_ORIGIN = "https://cert-practice-engine.vitoria-nuno.workers.dev";
const SUBMIT_URL = "https://feedback-shared.vitoria-nuno.chatgpt.site/api/knowmark/submit";

export function allowedOrigin(request: Request) {
  return new URL(request.url).origin === KNOWMARK_ORIGIN && request.headers.get("origin") === KNOWMARK_ORIGIN;
}

type Result = Exclude<QuotaResult, "allowed"> | "saved" | "declined" | "busy" | "unavailable";

/** Worker only. No fallback to the old inbox, raw request headers or body. */
export async function submitFeedback(
  db: Db, input: FeedbackInput, token: string | undefined, now: Date, ip: string, send = fetch,
): Promise<Result> {
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return "unavailable";
  try {
    const { category, text, ref } = input;
    const quota = await reserveFeedback(db, ref, now, ip);
    if (quota !== "allowed") return quota;
    const response = await send(SUBMIT_URL, {
      method: "POST",
      headers: { "content-type": "application/json", Origin: KNOWMARK_ORIGIN, "X-Feedback-Submit": token },
      credentials: "omit", redirect: "manual", cache: "no-store",
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ category, text, ref }),
    });
    if (response.status === 400) return "declined";
    if (response.status === 429) return "busy";
    if (response.status === 200 && (await response.json())?.saved === true) return "saved";
  } catch {
    // Retry with the same reference. Keep private details out of diagnostics.
  }
  return "unavailable";
}
