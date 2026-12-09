"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/context/SessionProvider";
import ApprovalBanner from "@/components/portal/ApprovalBanner";
import QuickActions from "@/components/portal/QuickActions";
import RecentActivity from "@/components/portal/RecentActivity";
import StatsRow from "@/components/portal/StatsRow";
import UpcomingEventsCard from "@/components/portal/UpcomingEventsCard";
import WelcomeBanner from "@/components/portal/WelcomeBanner";
import { getOpenRequestCount } from "@/lib/api/requests";
import { getProfileCompletion } from "@/components/portal/StatsRow";
import Reveal from "@/components/ui/Reveal";

export default function PortalDashboard() {
  const { user, profile, status, loading } = useSession();
  const [eventCount, setEventCount] = useState<number | null>(null);
  const [openRequests, setOpenRequests] = useState<number | null>(null);
  const [requestError, setRequestError] = useState(false);
  const statsLoading = loading || eventCount === null || Boolean(profile && openRequests === null && !requestError);
  const onCount = useCallback((count: number) => {
    setEventCount(count);
  }, []);
  useEffect(() => {
    if (!profile) return;
    let active = true;
    getOpenRequestCount(profile.id).then((count) => { if (active) { setOpenRequests(count); setRequestError(false); } })
      .catch(() => { if (active) setRequestError(true); });
    return () => { active = false; };
  }, [profile]);

  return (
    <div className="space-y-6">
      <WelcomeBanner name={profile?.fullName || [user?.first_name, user?.last_name].filter(Boolean).join(" ") || "Alumni"} status={status} completion={getProfileCompletion(profile)} />
      <ApprovalBanner status={status} />
      <StatsRow profile={profile} status={status} eventCount={eventCount} openRequests={openRequests} loading={statsLoading} requestError={requestError} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal delay={1}><QuickActions status={status} /></Reveal>
        <Reveal delay={2}><UpcomingEventsCard onCount={onCount} /></Reveal>
        <Reveal delay={3} className="lg:col-span-2"><RecentActivity /></Reveal>
      </div>
    </div>
  );
}
