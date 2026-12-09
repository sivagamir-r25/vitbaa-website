import Link from "next/link";
import type { SessionStatus } from "@/context/SessionProvider";

export default function WelcomeBanner({ name, status, completion }: { name: string; status: SessionStatus; completion: number }) {
  const firstName = name.trim().split(/\s+/)[0] || "Alumni";
  const ready = completion === 100;
  const message = status === "pending"
    ? "Your profile is under review. You can explore your alumni community while we verify your details."
    : status === "rejected"
      ? "Please review your profile details or contact the alumni team for support."
      : "Stay connected with your VIT Bhopal community and make the most of your alumni network.";
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#1d2250,#2c3370,#343e83)] px-4 py-6 text-white animate-gradient-shift sm:px-8 sm:py-8">
      <div aria-hidden="true" className="absolute -right-16 -top-24 size-64 rounded-full bg-accent/30 blur-3xl animate-float" />
      <div className="relative z-10 max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Welcome back, {firstName}</h1>
        <p className="mt-3 text-sm leading-6 text-white/75">{message}</p>
        <Link href={ready ? "/portal/achievements" : "/portal/profile"} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary hover:bg-white/90 focus-visible:outline-white">
          {ready ? "Share an achievement" : "Complete profile"}
        </Link>
      </div>
    </section>
  );
}
