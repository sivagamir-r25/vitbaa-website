"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "@/context/SessionProvider";
import RequestForm from "@/components/requests/RequestForm";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";

export default function ContactRequestAction() {
  const { user, profile, status, loading } = useSession();
  const [open, setOpen] = useState(false);
  const approved = Boolean(user && profile && status === "approved");

  if (loading) return <Card><Skeleton height="2.75rem" width="14rem" /></Card>;
  if (!approved || !profile) return <Card>
    <h2 className="text-lg font-semibold text-ink">Contact Alumni Affairs</h2>
    <p className="mt-2 text-sm leading-6 text-muted">Sign in with an approved alumni profile to send a request through the portal.</p>
    <Link href="/login?next=%2Fportal%2Frequests" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark">Log in to contact us</Link>
  </Card>;

  return <Card>
    <div className="flex flex-wrap items-center justify-between gap-4"><div><h2 className="text-lg font-semibold text-ink">Contact Alumni Affairs</h2><p className="mt-1 text-sm text-muted">Send a private request to the Alumni Affairs team.</p></div>
      <button type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)} className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark">{open ? "Close form" : "Contact Alumni Affairs"}</button>
    </div>
    {open && <div className="mt-5 border-t border-line pt-5"><RequestForm profileId={profile.id} onCreated={() => setOpen(false)} /></div>}
  </Card>;
}
