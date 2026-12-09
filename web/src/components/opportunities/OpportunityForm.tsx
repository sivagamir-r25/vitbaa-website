"use client";

import { useState, type FormEvent } from "react";
import { createOpportunity } from "@/lib/api/opportunities";
import { createErrorMessage } from "@/lib/create-errors";
import Alert from "@/components/ui/Alert";

export default function OpportunityForm({ profileId, onCreated, disabled = false }: { profileId: string; onCreated: () => void; disabled?: boolean }) {
  const [type, setType] = useState("");
  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [description, setDescription] = useState("");
  const [url, setUrl] = useState("");
  const [expiry, setExpiry] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    if (url && !/^https?:\/\/\S+$/i.test(url)) return setError("Enter a URL beginning with http:// or https://.");
    setSaving(true);
    try {
      await createOpportunity({
        submitted_by: profileId, type: type.trim(), title: title.trim(),
        organization: organization.trim() || null, description: description.trim(),
        external_url: url.trim() || null, expiry_date: expiry || null,
      });
      setType(""); setTitle(""); setOrganization(""); setDescription(""); setUrl(""); setExpiry(""); onCreated();
    } catch (reason) { setError(createErrorMessage(reason)); }
    finally { setSaving(false); }
  }

  return <form onSubmit={submit} className="space-y-4">
    <fieldset disabled={disabled || saving} className="space-y-4 disabled:opacity-60">
    <label className="block text-sm font-medium text-ink">Type<input required value={type} onChange={(event) => setType(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" /></label>
    <label className="block text-sm font-medium text-ink">Title<input required value={title} onChange={(event) => setTitle(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" /></label>
    <label className="block text-sm font-medium text-ink">Organization<input value={organization} onChange={(event) => setOrganization(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" /></label>
    <label className="block text-sm font-medium text-ink">Description<textarea required rows={4} value={description} onChange={(event) => setDescription(event.target.value)} className="mt-1 w-full rounded-xl border border-line p-3" /></label>
    <label className="block text-sm font-medium text-ink">External URL<input type="url" value={url} onChange={(event) => setUrl(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" /></label>
    <label className="block text-sm font-medium text-ink">Expiry date<input type="date" value={expiry} onChange={(event) => setExpiry(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" /></label>
    {error && <Alert type="error">{error}</Alert>}
    <button disabled={disabled || saving} className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Submitting…" : "Submit opportunity"}</button>
    </fieldset>
  </form>;
}
