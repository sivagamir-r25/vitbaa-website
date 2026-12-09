"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/context/SessionProvider";
import { getOpportunities } from "@/lib/api/opportunities";
import type { OpportunityRecord } from "@/lib/types";
import Alert from "@/components/ui/Alert";
import Skeleton from "@/components/ui/Skeleton";
import OpportunityForm from "@/components/opportunities/OpportunityForm";
import OpportunityList from "@/components/opportunities/OpportunityList";
import FormDisclosure from "@/components/shared/FormDisclosure";

export default function OpportunitiesPanel() {
  const { profile, status, loading: sessionLoading } = useSession();
  const [items, setItems] = useState<OpportunityRecord[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const refresh = useCallback(() => setReload((value) => value + 1), []);
  useEffect(() => {
    if (!profile) return;
    let active = true;
    getOpportunities(profile.id).then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setError("Could not load opportunities. Please try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [profile, reload]);
  const approved = status === "approved" && profile;
  return <div className="space-y-6">
    <header className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold text-ink">Opportunities</h2><p className="mt-1 text-sm text-muted">Explore opportunities shared by VITBAA members.</p></div>
      {profile && <FormDisclosure label="New opportunity" disabled={!approved}><OpportunityForm profileId={profile.id} disabled={!approved} onCreated={refresh} /></FormDisclosure>}
    </header>
    {!approved && <Alert type="info">An approved alumni profile is required to submit opportunities. Forms are disabled until approval.</Alert>}
    {error && <Alert type="error">{error}</Alert>}
    {sessionLoading || (profile && loading) ? <div role="status" className="space-y-4"><Skeleton height="8rem" /><Skeleton height="8rem" /></div> : <OpportunityList items={items} />}
  </div>;
}
