"use client";

import Link from "next/link";
import { useSession } from "@/context/SessionProvider";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showDashboardLink?: boolean;
}

export default function PageHeader({ title, subtitle, showDashboardLink = false }: PageHeaderProps) {
  const { user, loading } = useSession();
  return (
    <header className="relative isolate overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary text-white">
      <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-50" />
      <div aria-hidden="true" className="absolute -right-20 -top-32 size-80 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/75">
            {subtitle}
          </p>
        )}
        {showDashboardLink && !loading && user && (
          <Link href="/portal" className="mt-5 inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-white">
            Back to Dashboard
          </Link>
        )}
      </div>
    </header>
  );
}
