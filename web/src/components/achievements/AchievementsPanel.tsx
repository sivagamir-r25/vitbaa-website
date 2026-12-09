"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/context/SessionProvider";
import { getMyAchievements } from "@/lib/api/achievements";
import type { AchievementRecord } from "@/lib/types";
import Alert from "@/components/ui/Alert";
import Skeleton from "@/components/ui/Skeleton";
import AchievementForm from "@/components/achievements/AchievementForm";
import AchievementList from "@/components/achievements/AchievementList";
import FormDisclosure from "@/components/shared/FormDisclosure";

export default function AchievementsPanel() {
  const { profile, status, loading: sessionLoading } = useSession();
  const [items, setItems] = useState<AchievementRecord[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const reloadItems = useCallback(() => setReload((value) => value + 1), []);

  useEffect(() => {
    if (!profile) return;
    let active = true;
    getMyAchievements(profile.id).then((data) => { if (active) setItems(data); })
      .catch(() => { if (active) setError("Could not load achievements. Please try again."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [profile, reload]);

  const approved = status === "approved" && profile;
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-2xl font-semibold text-ink">Achievements</h2><p className="mt-1 text-sm text-muted">Share milestones with the alumni community.</p></div>
        {profile && <FormDisclosure label="New achievement" disabled={!approved}><AchievementForm profileId={profile.id} disabled={!approved} onCreated={reloadItems} /></FormDisclosure>}
      </header>
      {!approved && <Alert type="info">An approved alumni profile is required to submit achievements. Forms are disabled until approval.</Alert>}
      {error && <Alert type="error">{error}</Alert>}
      {sessionLoading || (profile && loading) ? <div role="status" className="space-y-4"><Skeleton height="8rem" /><Skeleton height="8rem" /></div> : <AchievementList items={items} />}
    </div>
  );
}
