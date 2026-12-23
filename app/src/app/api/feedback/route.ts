import { VISITOR_DAILY_LIMIT, parseFeedback } from "@/lib/feedback";
import { feedbackContext, json, overRateLimit, sameOrigin } from "@/lib/feedback-server";
import { allowedOrigin, submitFeedback } from "@/lib/feedback-submit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!sameOrigin(request) || !allowedOrigin(request)) return json({ error: "Not allowed." }, 403);
  const { env } = await feedbackContext();
  if (!env.FEEDBACK_DB || !env.FEEDBACK_LIMITER) return json({ error: "Feedback isn't available right now." }, 503);
  if (await overRateLimit(env, request, "send")) {
    return json({ error: "That's a lot of feedback at once. Try again in a minute." }, 429);
  }

  if (!/^application\/json(?:;\s*charset=utf-8)?$/i.test(request.headers.get("content-type") ?? "")) {
    return json({ error: "Send a JSON object." }, 415);
  }
  if (Number(request.headers.get("content-length")) > 4096) return json({ error: "Message too long." }, 413);
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Send a JSON object." }, 400);
  }
  const parsed = parseFeedback(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);
  if ("spam" in parsed) return json({ ok: true });

  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  const result = await submitFeedback(env.FEEDBACK_DB, parsed.value, env.FEEDBACK_SUBMIT_TOKEN, new Date(), ip);
  switch (result) {
    case "saved": return json({ ok: true });
    case "visitor-limit": return json({ error: `You can send up to ${VISITOR_DAILY_LIMIT} messages a day. Please try again tomorrow.` }, 429);
    case "daily-cap": return json({ error: "We've had a lot of feedback today. Please try again tomorrow." }, 429);
    case "declined": return json({ error: "Edit your comment and check for personal details before trying again." }, 400);
    case "busy": return json({ error: "Feedback is busy. Please try again later." }, 429);
    case "unavailable": return json({ error: "We couldn't confirm delivery. Try again with the same comment." }, 503);
  }
}
