"use client";

import { useState, type FormEvent } from "react";
import { createInvite } from "@/lib/api/invites";
import { createErrorMessage } from "@/lib/create-errors";
import { isEmail } from "@/lib/validators";
import Alert from "@/components/ui/Alert";

export default function InviteForm({ profileId, onCreated, disabled = false }: { profileId: string; onCreated: () => void; disabled?: boolean }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const normalizedEmail = email.trim().toLowerCase();
    if (!isEmail(normalizedEmail)) return setError("Enter a valid email address.");
    setSaving(true);
    try {
      await createInvite({ invited_by: profileId, email: normalizedEmail });
      setEmail(""); onCreated();
    } catch (reason) { setError(createErrorMessage(reason)); }
    finally { setSaving(false); }
  }

  return <form onSubmit={submit} className="space-y-4">
    <fieldset disabled={disabled || saving} className="space-y-4 disabled:opacity-60">
    <label className="block text-sm font-medium text-ink">Friend’s email
      <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" />
    </label>
    <p className="text-sm text-muted">Your friend must still register and wait for profile approval.</p>
    {error && <Alert type="error">{error}</Alert>}
    <button disabled={disabled || saving} className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Recording…" : "Record invitation"}</button>
    </fieldset>
  </form>;
}
