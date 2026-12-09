import Link from "next/link";
import type { ReactNode } from "react";
import Card from "@/components/ui/Card";

export default function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-4 py-12">
      <div className="w-full max-w-2xl">
        <Link href="/" className="mx-auto mb-8 flex w-fit items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white">V</span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-wide text-primary">VITBAA</span>
            <span className="block text-xs text-muted">Alumni Association</span>
          </span>
        </Link>
        <Card className="p-6 sm:p-9">
          <header className="mb-7 text-center">
            <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
            <p className="mt-2 text-sm text-muted">{description}</p>
          </header>
          {children}
        </Card>
      </div>
    </main>
  );
}
