"use client";

import { useState, type FormEvent } from "react";
import { createAchievement } from "@/lib/api/achievements";
import { uploadPortalFile } from "@/lib/api/uploads";
import { createErrorMessage } from "@/lib/create-errors";
import Alert from "@/components/ui/Alert";

export default function AchievementForm({
  profileId,
  onCreated,
  disabled = false,
}: {
  profileId: string;
  onCreated: () => void;
  disabled?: boolean;
}) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [certificate, setCertificate] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    setSaving(true);
    try {
      const imageId = image ? await uploadPortalFile(image, "achievementImage") : null;
      const certificateId = certificate ? await uploadPortalFile(certificate, "certificate") : null;
      await createAchievement({ alumni_profile: profileId, title: title.trim(), details: details.trim() || null, image: imageId, certificate: certificateId });
      setTitle(""); setDetails(""); setImage(null); setCertificate(null); onCreated();
    } catch (reason) {
      setError(reason instanceof Error && reason.message.startsWith("Choose an image")
        ? reason.message : createErrorMessage(reason));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <fieldset disabled={disabled || saving} className="space-y-4 disabled:opacity-60">
      <label className="block text-sm font-medium text-ink">Achievement title
        <input required value={title} onChange={(event) => setTitle(event.target.value)} className="mt-1 min-h-11 w-full rounded-xl border border-line px-3" />
      </label>
      <label className="block text-sm font-medium text-ink">Details
        <textarea value={details} onChange={(event) => setDetails(event.target.value)} rows={4} className="mt-1 w-full rounded-xl border border-line p-3" />
      </label>
      <FileInput label="Image" value={image} onChange={setImage} />
      <FileInput label="Certificate" value={certificate} onChange={setCertificate} />
      {error && <Alert type="error">{error}</Alert>}
      <button disabled={disabled || saving} className="min-h-11 rounded-full bg-primary px-5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Submitting…" : "Share achievement"}</button>
      </fieldset>
    </form>
  );
}

function FileInput({ label, value, onChange }: { label: string; value: File | null; onChange: (file: File | null) => void }) {
  return <label className="block text-sm font-medium text-ink">{label} <span className="text-muted">(image or PDF, up to 5 MB)</span>
    <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" onChange={(event) => onChange(event.target.files?.[0] ?? null)} className="mt-1 block w-full text-sm" />
    {value && <span className="mt-1 block text-xs text-muted">{value.name}</span>}
  </label>;
}
