"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/context/SessionProvider";
import { getMyInvites } from "@/lib/api/invites";
import type { AlumniInviteRecord } from "@/lib/types";
import Alert from "@/components/ui/Alert";
import Skeleton from "@/components/ui/Skeleton";
import InviteForm from "@/components/invites/InviteForm";
import InviteList from "@/components/invites/InviteList";
import FormDisclosure from "@/components/shared/FormDisclosure";

export default function InvitesPanel() {
  const { profile, status, loading: sessionLoading } = useSession();
  const [items, setItems] = useState<AlumniInviteRecord[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const refresh = useCallback(() => setReload((value) => value + 1), []);
  useEffect(() => {
    if (!profile) return;
    let active = true;
    getMyInvites(profile.id).then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setError("Could not load invitations. Please try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [profile, reload]);
  const approved = status === "approved" && profile;
  return <div className="space-y-5">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold text-ink">Invite a friend</h2><p className="mt-1 text-sm text-muted">Help another VITian reconnect with the alumni community.</p></div>
      {profile && <FormDisclosure label="New invitation" disabled={!approved}><InviteForm profileId={profile.id} disabled={!approved} onCreated={refresh} /></FormDisclosure>}
    </header>
    {!approved && <Alert type="info">An approved alumni profile is required to send invitations. Forms are disabled until approval.</Alert>}
    {error && <Alert type="error">{error}</Alert>}
    <section className="space-y-3"><h2 className="text-lg font-semibold text-ink">Invited emails</h2>
      {sessionLoading || (profile && loading) ? <div role="status" className="space-y-3"><Skeleton height="4rem" /><Skeleton height="4rem" /></div> : <InviteList items={items} />}
    </section>
  </div>;
}
