import type { Metadata } from "next";
import { FeedbackForm } from "@/components/FeedbackForm";

export const metadata: Metadata = {
  title: "Send feedback",
  description: "Tell us what to improve. No account needed.",
};

export default function FeedbackPage() {
  return (
    <>
      <h1>Send feedback</h1>
      <p className="lead">
        Share a problem, suggestion or something you liked. You’ll see a private preview before you choose to send.
      </p>
      <FeedbackForm />
    </>
  );
}
