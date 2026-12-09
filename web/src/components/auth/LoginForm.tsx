"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import FormField from "@/components/shared/FormField";
import Alert from "@/components/ui/Alert";
import AuthShell from "./AuthShell";
import { useSession } from "@/context/SessionProvider";
import { loginErrorMessage } from "@/lib/auth-errors";
import { login, LoginVerificationError } from "@/lib/auth";
import { isEmail } from "@/lib/validators";

export default function LoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const { establishSession, clearSession } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!isEmail(email)) return setError("Please enter a valid email address.");
    if (!password) return setError("Please enter your password.");
    setLoading(true);
    try {
      const verifiedUser = await login(email.trim(), password);
      await establishSession(verifiedUser);
      router.replace(getPortalDestination(nextPath));
      router.refresh();
    } catch (reason) {
      if (reason instanceof LoginVerificationError) clearSession();
      setError(loginErrorMessage(reason));
    } finally {
      setLoading(false);
    }

    function getPortalDestination(path: string): string {
      const destination = new URL(path, "https://portal.invalid");
      if (destination.origin === "https://portal.invalid" && /^\/portal(?:\/|$)/.test(destination.pathname)) {
        return `${destination.pathname}${destination.search}${destination.hash}`;
      }
      return "/portal";
    }
  }

  return (
    <AuthShell title="Welcome back" description="Sign in to your alumni account.">
      <form onSubmit={submit} className="space-y-5">
        <FormField id="loginEmail" label="Email address" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(event) => setEmail(event.target.value)} />
        <div className="relative">
          <FormField id="loginPassword" label="Password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(event) => setPassword(event.target.value)} className="pr-12" />
          <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)} className="absolute inset-y-7 right-0 flex w-12 items-center justify-center text-muted hover:text-primary">
            {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
          </button>
        </div>
        {error && <Alert type="error">{error}</Alert>}
        <button type="submit" disabled={loading} className="w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">Don&apos;t have an account? <Link href="/register" className="font-semibold text-primary hover:text-primary-dark">Register</Link></p>
    </AuthShell>
  );
}
