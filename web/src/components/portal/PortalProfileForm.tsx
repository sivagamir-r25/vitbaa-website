"use client";

import { useState, type FormEvent } from "react";
import { useSession } from "@/context/SessionProvider";
import { createMyProfile, updateMyProfile, type ProfileData } from "@/lib/api/profile";
import { isEmail, isPhone, isYear } from "@/lib/validators";
import { createErrorMessage } from "@/lib/create-errors";
import Alert from "@/components/ui/Alert";
import Card from "@/components/ui/Card";
import ProfileFields, { type ProfileFormValues } from "@/components/portal/ProfileFields";

function initialValues(profile: ReturnType<typeof useSession>["profile"]): ProfileFormValues {
  return {
    fullName: profile?.fullName ?? "",
    registrationNumber: profile?.registrationNumber ?? "",
    degree: profile?.degree ?? "",
    graduationYear: profile?.graduationYear ? String(profile.graduationYear) : "",
    primaryMobile: profile?.primaryMobile ?? "",
    alternateMobile: profile?.alternateMobile ?? "",
    alternateEmail: profile?.alternateEmail ?? "",
    currentCompany: profile?.currentCompany ?? "",
    designation: profile?.designation ?? "",
    city: profile?.city ?? "",
    country: profile?.country ?? "",
    linkedinUrl: profile?.linkedinUrl ?? "",
  };
}

export default function PortalProfileForm({ initialError = "" }: { initialError?: string }) {
  const { user, profile, refresh, status } = useSession();
  const [values, setValues] = useState(() => initialValues(profile));
  const [error, setError] = useState(initialError);
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const onChange = (key: keyof ProfileFormValues, value: string) => setValues((current) => ({ ...current, [key]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setSuccess("");
    if (!isYear(values.graduationYear)) return setError("Enter a valid graduation year.");
    if (!isPhone(values.primaryMobile) || (values.alternateMobile && !isPhone(values.alternateMobile))) return setError("Enter a valid mobile number.");
    if (values.alternateEmail && !isEmail(values.alternateEmail)) return setError("Enter a valid alternate email.");
    const data: ProfileData = {
      ...values,
      graduationYear: Number(values.graduationYear),
      alternateMobile: values.alternateMobile || null,
      alternateEmail: values.alternateEmail || null,
      currentCompany: values.currentCompany || null,
      designation: values.designation || null,
      city: values.city || null,
      country: values.country || null,
      linkedinUrl: values.linkedinUrl || null,
    };
    setSaving(true);
    try {
      if (profile) await updateMyProfile(profile.id, data);
      else await createMyProfile(data);
      await refresh();
      setSuccess("Your profile has been saved.");
    } catch (saveError) {
      setError(createErrorMessage(saveError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div><h2 className="text-2xl font-semibold text-ink">My profile</h2><p className="mt-1 text-sm text-muted">Keep your alumni details up to date.</p></div>
      <Card>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-ink">Personal information</h2>
          <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold capitalize text-primary">Approval status: {status}</span>
        </div>
        <p className="mb-5 text-sm text-muted">Account email <span className="font-medium text-ink">{user?.email}</span></p>
        {error && <div className="mb-4"><Alert type="error">{error}</Alert></div>}
        {success && <div className="mb-4"><Alert type="success">{success}</Alert></div>}
        <form onSubmit={handleSubmit}>
          <ProfileFields values={values} onChange={onChange} />
          <div className="sticky bottom-0 z-10 -mx-4 mt-6 border-t border-line bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
            <button disabled={saving} className="inline-flex min-h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-white hover:bg-primary-dark disabled:cursor-wait disabled:opacity-60">
              {saving ? "Saving…" : "Save profile"}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
