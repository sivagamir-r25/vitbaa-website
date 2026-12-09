"use client";

import { useState, type FormEvent } from "react";
import { createRequest } from "@/lib/api/requests";
import { uploadPortalFile } from "@/lib/api/uploads";
import { createErrorMessage } from "@/lib/create-errors";
import type { RequestType } from "@/lib/types";
import Alert from "@/components/ui/Alert";

const requestTypes: { value: RequestType; label: string }[] = [
  { value: "contact", label: "Contact" }, { value: "campus_visit", label: "Campus visit" },
  { value: "recruit", label: "Recruit" }, { value: "volunteer", label: "Volunteer" },
  { value: "mentor", label: "Mentor" }, { value: "chapter_request", label: "Chapter request" },
  { value: "other", label: "Other" },
];

export default function RequestForm({ profileId, onCreated, disabled = false }: { profileId: string; onCreated: () => void; disabled?: boolean }) {
  const [type, setType] = useState<RequestType>("contact");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setSaving(true);
    try {
      const attachment = file ? await uploadPortalFile(file, "attachment") : null;
      await createRequest({ alumni_profile: profileId, request_type: type, subject: subject.trim(), message: message.trim(), attachment });
      setSubject(""); setMessage(""); setFile(null); onCreated();
    } catch (reason) {
      setError(reason instanceof Error && reason.message.startsWith("Choose an image")
        ? reason.message : createErrorMessage(reason));
    } finally { setSaving(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset disabled={disabled || saving} className="space-y-4 disabled:opacity-60">
      <label className="block text-sm font-medium text-ink">Request type
        <select value={type} onChange={(event) => setType(event.target.value as RequestType)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3">{requestTypes.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select>
      </label>
      <label className="block text-sm font-medium text-ink">Subject<input required value={subject} onChange={(event) => setSubject(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" /></label>
      <label className="block text-sm font-medium text-ink">Message<textarea required rows={4} value={message} onChange={(event) => setMessage(event.target.value)} className="mt-1 w-full rounded-xl border border-line p-3" /></label>
      <label className="block text-sm font-medium text-ink">Attachment <span className="text-muted">(image or PDF, up to 5 MB)</span><input type="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" onChange={(event) => setFile(event.target.files?.[0] ?? null)} className="mt-1 block w-full text-sm" /></label>
      {error && <Alert type="error">{error}</Alert>}
      <button disabled={disabled || saving} className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Submitting…" : "Submit request"}</button>
      </fieldset>
    </form>
  );
}
