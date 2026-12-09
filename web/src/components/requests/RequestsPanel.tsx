"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/context/SessionProvider";
import { getMyRequests } from "@/lib/api/requests";
import type { AlumniRequestRecord } from "@/lib/types";
import Alert from "@/components/ui/Alert";
import Skeleton from "@/components/ui/Skeleton";
import RequestForm from "@/components/requests/RequestForm";
import RequestList from "@/components/requests/RequestList";
import FormDisclosure from "@/components/shared/FormDisclosure";

export default function RequestsPanel() {
  const { profile, status, loading: sessionLoading } = useSession();
  const [items, setItems] = useState<AlumniRequestRecord[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const reloadItems = useCallback(() => setReload((value) => value + 1), []);
  useEffect(() => {
    if (!profile) return;
    let active = true;
    getMyRequests(profile.id).then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setError("Could not load requests. Please try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [profile, reload]);
  const approved = status === "approved" && profile;
  return <div className="space-y-5">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold text-ink">Requests</h2><p className="mt-1 text-sm text-muted">Contact Alumni Affairs and track your requests.</p></div>
      {profile && <FormDisclosure label="New request" disabled={!approved}><RequestForm profileId={profile.id} disabled={!approved} onCreated={reloadItems} /></FormDisclosure>}
    </header>
    {!approved && <Alert type="info">An approved alumni profile is required to submit requests. Forms are disabled until approval.</Alert>}
    {error && <Alert type="error">{error}</Alert>}
    {sessionLoading || (profile && loading) ? <div role="status" className="space-y-4"><Skeleton height="7rem" /><Skeleton height="7rem" /></div> : <RequestList items={items} />}
  </div>;
}
