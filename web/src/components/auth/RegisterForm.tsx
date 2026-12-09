"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Alert from "@/components/ui/Alert";
import AuthShell from "./AuthShell";
import { RegistrationContactFields } from "./RegistrationContactFields";
import { RegistrationIdentityFields } from "./RegistrationIdentityFields";
import { RegistrationPasswordFields } from "./RegistrationPasswordFields";
import type { RegistrationData, RegistrationErrors, RegistrationField } from "./RegistrationData";
import { useSession } from "@/context/SessionProvider";
import { createMyProfile } from "@/lib/api/profile";
import { login, registerAccount } from "@/lib/auth";
import { loginErrorMessage, registrationErrorMessage } from "@/lib/auth-errors";
import { isEmail, isPhone, isYear } from "@/lib/validators";
import { DEGREES } from "@/lib/degrees";
import { createErrorMessage } from "@/lib/create-errors";

const initialData: RegistrationData = {
  fullName: "", registrationNumber: "", degree: "", graduationYear: "",
  email: "", alternateEmail: "", primaryMobile: "", alternateMobile: "",
  password: "", confirmPassword: "",
};

function validate(data: RegistrationData): RegistrationErrors {
  const errors: RegistrationErrors = {};
  if (data.fullName.trim().length < 2) errors.fullName = "Enter your full name.";
  if (!data.registrationNumber.trim()) errors.registrationNumber = "Enter your registration number.";
  if (!DEGREES.includes(data.degree)) errors.degree = "Select your degree.";
  if (!isYear(data.graduationYear)) errors.graduationYear = `Enter a year from 2000 to ${new Date().getFullYear()}.`;
  if (!isEmail(data.email)) errors.email = "Enter a valid email address.";
  if (data.alternateEmail.trim() && !isEmail(data.alternateEmail)) errors.alternateEmail = "Enter a valid alternate email.";
  if (!isPhone(data.primaryMobile)) errors.primaryMobile = "Enter a valid primary mobile number.";
  if (data.alternateMobile.trim() && !isPhone(data.alternateMobile)) errors.alternateMobile = "Enter a valid alternate mobile number.";
  if (data.password.length < 8) errors.password = "Password must be at least 8 characters.";
  if (data.confirmPassword !== data.password) errors.confirmPassword = "Passwords do not match.";
  return errors;
}

export default function RegisterForm() {
  const router = useRouter();
  const { refresh, establishSession, clearSession } = useSession();
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState<RegistrationErrors>({});
  const [message, setMessage] = useState("");
  const [complete, setComplete] = useState(false);
  const [loading, setLoading] = useState(false);

  function update(field: RegistrationField, value: string) {
    setData((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setMessage("");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validate(data);
    setErrors(validation);
    if (Object.keys(validation).length) return;
    setLoading(true);
    const [first_name, ...rest] = data.fullName.trim().split(/\s+/);
    try {
      await registerAccount({ email: data.email.trim(), password: data.password, first_name, last_name: rest.join(" ") });
    } catch (error) {
      setMessage(registrationErrorMessage(error));
      setLoading(false);
      return;
    }
    try {
      const verifiedUser = await login(data.email.trim(), data.password);
      await establishSession(verifiedUser);
    } catch (error) {
      if (error instanceof Error && error.name === "LoginVerificationError") clearSession();
      setMessage(`Your account was created, but sign-in failed. ${loginErrorMessage(error)}`);
      setLoading(false);
      return;
    }
    try {
      await createMyProfile({
        fullName: data.fullName.trim(), registrationNumber: data.registrationNumber.trim(),
        degree: data.degree, graduationYear: Number(data.graduationYear),
        primaryMobile: data.primaryMobile.trim(), alternateMobile: data.alternateMobile.trim() || null,
        alternateEmail: data.alternateEmail.trim() || null, currentCompany: null,
        designation: null, city: null, country: null, linkedinUrl: null,
      });
      await refresh();
      setComplete(true);
    } catch (error) {
      router.replace(`/portal/profile?notice=${encodeURIComponent("Your account was created. Complete your alumni profile to continue.")}&error=${encodeURIComponent(createErrorMessage(error))}`);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  if (complete) return <AuthShell title="Registration received" description="Your profile is pending approval."><Alert type="success">Registration received. Your profile is pending approval.</Alert><Link href="/portal" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white">Continue to portal</Link></AuthShell>;
  return (
    <AuthShell title="Create your account" description="Join the VIT Bhopal alumni community.">
      <form onSubmit={submit} className="space-y-6">
        {message && <Alert type="error">{message}</Alert>}
        <RegistrationIdentityFields data={data} errors={errors} onChange={update} />
        <RegistrationContactFields data={data} errors={errors} onChange={update} />
        <RegistrationPasswordFields data={data} errors={errors} onChange={update} />
        <button type="submit" disabled={loading} className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60">{loading ? "Submitting..." : "Create account"}</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Already have an account? <Link href="/login" className="font-semibold text-primary hover:text-primary-dark">Log in</Link></p>
    </AuthShell>
  );
}
