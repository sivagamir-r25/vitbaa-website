"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/context/SessionProvider";
import {
  DuplicateEventRegistrationError,
  RegistrationCheckError,
  registerForEvent,
} from "@/lib/api/event-registrations";
import { createErrorMessage } from "@/lib/create-errors";
import Alert from "@/components/ui/Alert";
import EventFeedbackForm from "@/components/events/EventFeedbackForm";

export default function EventActions({
  eventId,
  eventSlug,
  registrationOpen,
  feedbackOpen,
}: {
  eventId: string;
  eventSlug: string;
  registrationOpen: boolean;
  feedbackOpen: boolean;
}) {
  const { user, profile, status } = useSession();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function submitRegistration() {
    setMessage("");
    setSuccess(false);
    if (!user) {
      router.push(`/login?next=${encodeURIComponent(`/events/${eventSlug}`)}`);
      return;
    }
    if (!profile || status !== "approved") {
      setMessage("This needs an approved alumni profile.");
      return;
    }
    setSubmitting(true);
    try {
      await registerForEvent(eventId, profile.id);
      setSuccess(true);
      setMessage("You have registered for this event.");
    } catch (error) {
      if (error instanceof DuplicateEventRegistrationError) {
        setMessage("You have already registered.");
      } else if (error instanceof RegistrationCheckError) {
        setMessage("Something went wrong. Please try again.");
      } else {
        setMessage(createErrorMessage(error));
      }
    } finally {
      setSubmitting(false);
    }
  }

  const approved = Boolean(profile) && status === "approved";
  if (!registrationOpen && !(feedbackOpen && approved)) return null;
  return (
    <div className="mt-6 border-t border-line pt-5">
      <div className="flex flex-wrap gap-3">
        {registrationOpen && <button type="button" onClick={submitRegistration} disabled={submitting || !approved} className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-60">{submitting ? "Registering…" : "Register"}</button>}
      </div>
      {registrationOpen && !approved && <div className="mt-4"><Alert type="info">An approved alumni profile is required to register for events.</Alert></div>}
      {message && <div className="mt-4"><Alert type={success ? "success" : "error"}>{message}</Alert></div>}
      {feedbackOpen && status === "approved" && <EventFeedbackForm eventId={eventId} />}
    </div>
  );
}
