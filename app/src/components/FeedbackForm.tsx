"use client";

import { useEffect, useRef, useState } from "react";
import { CATEGORIES, MAX_MESSAGE, VISITOR_DAILY_LIMIT, cleanPage, screenExample, type Category } from "@/lib/feedback";

export function FeedbackForm() {
  const [category, setCategory] = useState<Category>("idea");
  const [message, setMessage] = useState("");
  const [page, setPage] = useState<string | null>(null);
  const [website, setWebsite] = useState(""); // honeypot
  const [step, setStep] = useState<"edit" | "preview" | "sent">("edit");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const editor = useRef<HTMLTextAreaElement>(null);
  const last = useRef<{ category: Category; text: string; ref: string } | null>(null);

  // Local navigation only. No path, query or study history goes to the service.
  useEffect(() => {
    try {
      const ref = new URL(document.referrer);
      if (ref.origin === window.location.origin && ref.pathname !== "/feedback") setPage(cleanPage(ref.pathname));
    } catch {
      // no referrer
    }
  }, []);
  useEffect(() => { heading.current?.focus(); }, [step]);

  function edit() {
    setError("");
    setStep("edit");
    requestAnimationFrame(() => editor.current?.focus());
  }

  if (step === "sent") {
    return (
      <div className="card stack" role="status">
        <h2 className="verdict good" tabIndex={-1} ref={heading}>Thanks, your feedback was sent.</h2>
        <div className="actions">
          <button type="button" className="button secondary" onClick={edit}>Send more</button>
          <a className="button" href={page ?? "/"}>Back to practice</a>
        </div>
      </div>
    );
  }

  const text = screenExample(message);
  async function send() {
    if (sending || step !== "preview") return;
    if (navigator.onLine === false) return setError("You’re offline. Reconnect and try again. Nothing is queued.");
    if (!window.crypto?.randomUUID) return setError("Feedback requires a secure connection.");
    if (last.current?.category !== category || last.current.text !== text) {
      last.current = { category, text, ref: crypto.randomUUID() };
    }
    setError("");
    setSending(true);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch("/api/feedback", {
        method: "POST", headers: { "content-type": "application/json" },
        credentials: "omit", redirect: "error", referrerPolicy: "strict-origin", cache: "no-store",
        signal: controller.signal, body: JSON.stringify({ ...last.current, website }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (res.status === 200 && data.ok === true) {
        last.current = null;
        setMessage("");
        setStep("sent");
      } else {
        setError(data.error || "We couldn't confirm delivery. Try again with the same comment.");
      }
    } catch {
      setError("We couldn't confirm delivery. Check your connection and try again. Nothing is queued.");
    } finally {
      clearTimeout(timer);
      setSending(false);
    }
  }

  return (
    <div className="card stack feedback-form">
      {step === "edit" ? (
        <form className="stack" onSubmit={(e) => {
          e.preventDefault();
          if (!text || text.length > MAX_MESSAGE) {
            setError("Please revise your comment to fit 500 characters.");
            return;
          }
          setError("");
          setStep("preview");
        }}>
          <label className="field">
            <span>What is it about?</span>
            <select value={category} onChange={(e) => setCategory(e.target.value as Category)}>
              {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Your feedback</span>
            <textarea
              ref={editor} value={message} onChange={(e) => setMessage(e.target.value)}
              rows={5} maxLength={MAX_MESSAGE} required autoComplete="off" spellCheck={false}
              placeholder={category === "question" ? "Which question looks wrong? Please use its ID." : "What would you like to share?"}
            />
            <span className="muted small">
              {message.length}/{MAX_MESSAGE}. Leave out names, contact details, secrets and exam material.
              Younger learners, ask an adult to send feedback for you.
            </span>
          </label>
          <label className="visually-hidden" aria-hidden="true">
            Leave this empty
            <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
          </label>
          <div className="actions">
            <button type="submit" className="button" disabled={!message.trim()}>Preview comment</button>
          </div>
        </form>
      ) : (
        <>
          <h2 tabIndex={-1} ref={heading}>{CATEGORIES.find((c) => c.id === category)?.category} · Preview</h2>
          <p>{text !== message.trim() && "Some details were removed. "}Check for personal details the filter missed.</p>
          <p className="inbox-message" dir="auto">{text}</p>
          <p>OpenAI processes your feedback. AI may help the owner review it privately for Knowmark.</p>
          <div className="actions">
            <button type="button" className="button" disabled={sending} onClick={send}>
              {sending ? "Sending…" : "Send feedback"}
            </button>
            <button type="button" className="button secondary" disabled={sending} onClick={edit}>Edit comment</button>
          </div>
        </>
      )}
      {error && <p className="verdict bad" role="alert">{error}</p>}
      <details className="muted small">
        <summary>What gets shared?</summary>
        <p>Only your category, previewed text and a random reference to prevent duplicates.
          No page or practice data is attached. You can send up to {VISITOR_DAILY_LIMIT} messages a day.</p>
        <p>Reviewed text is cleared. Unreviewed comments expire after 30 days and are deleted during cleanup.
          Hosting logs and backups may last longer. The host may log your IP address.</p>
      </details>
    </div>
  );
}
