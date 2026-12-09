"use client";

import { useState, type FormEvent } from "react";
import { useSession } from "@/context/SessionProvider";
import { createEventFeedback } from "@/lib/api/event-feedback";
import { createErrorMessage } from "@/lib/create-errors";
import Alert from "@/components/ui/Alert";

export default function EventFeedbackForm({ eventId }: { eventId: string }) {
  const { profile, status } = useSession();
  const [rating, setRating] = useState("5");
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(""); setSaved(false);
    if (!profile || status !== "approved") return setMessage("This needs an approved alumni profile.");
    setSaving(true);
    try {
      await createEventFeedback({ event: eventId, alumni_profile: profile.id, rating: Number(rating), feedback: feedback.trim() });
      setSaved(true); setMessage("Thank you for sharing your feedback."); setFeedback("");
    } catch (error) {
      setMessage(createErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-5 space-y-4 rounded-2xl border border-line bg-surface p-4">
      <h3 className="font-semibold text-ink">Event feedback</h3>
      <label className="block text-sm font-medium text-ink">Rating
        <select value={rating} onChange={(event) => setRating(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line bg-white px-3 sm:max-w-48">
          {[1, 2, 3, 4, 5].map((value) => <option key={value} value={value}>{value} / 5</option>)}
        </select>
      </label>
      <label className="block text-sm font-medium text-ink">Your feedback
        <textarea required value={feedback} onChange={(event) => setFeedback(event.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-line bg-white p-3" />
      </label>
      <button disabled={saving} className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Sending…" : "Submit feedback"}</button>
      {message && <Alert type={saved ? "success" : "error"}>{message}</Alert>}
    </form>
  );
}
