"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/context/SessionProvider";
import { getMyAchievements } from "@/lib/api/achievements";
import { getMyRequests } from "@/lib/api/requests";
import type { AchievementRecord, AlumniRequestRecord } from "@/lib/types";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import Alert from "@/components/ui/Alert";
import Skeleton from "@/components/ui/Skeleton";
import Badge from "@/components/ui/Badge";

type Activity = { id: string; title: string; date: string; href: string; kind: string; status: string };

export default function RecentActivity() {
  const { profile, loading: sessionLoading } = useSession();
  const [items, setItems] = useState<Activity[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!profile) return;
    let active = true;
    Promise.all([getMyAchievements(profile.id), getMyRequests(profile.id)])
      .then(([achievements, requests]) => {
        if (active) setItems(toActivities(achievements, requests));
      })
      .catch(() => { if (active) setError("Could not load recent activity."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [profile]);

  return (
    <Card>
      <h2 className="text-lg font-semibold text-ink">Recent activity</h2>
      <div className="mt-4">
        {error ? <Alert type="error">{error}</Alert> : sessionLoading || loading && profile ? <div role="status" aria-label="Loading recent activity" className="space-y-4"><Skeleton height="3rem" /><Skeleton height="3rem" /><Skeleton height="3rem" /></div> : !profile ? <EmptyState title="Profile needed" text="Complete your alumni profile to see your activity." /> : items.length ? <ul className="divide-y divide-line">
          {items.map((item) => <li key={`${item.kind}-${item.id}`} className="flex items-start gap-3 py-4">
            <span className="mt-1 size-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <Link href={item.href} className="font-medium text-ink hover:text-primary">{item.title}</Link>
              <p className="mt-1 text-xs text-muted">{item.kind} · {relativeDate(item.date)}</p>
            </div>
            <Badge status={item.status} />
          </li>)}
        </ul> : <EmptyState title="No recent activity" text="Your latest achievements and requests will appear here." />}
      </div>
    </Card>
  );
}

function toActivities(achievements: AchievementRecord[], requests: AlumniRequestRecord[]): Activity[] {
  return [
    ...achievements.map((item) => ({ id: item.id, title: item.title, date: item.date_created, href: "/portal/achievements", kind: "Achievement", status: item.status })),
    ...requests.map((item) => ({ id: item.id, title: item.subject, date: item.date_created, href: "/portal/requests", kind: "Request", status: item.status })),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 5);
}

function relativeDate(value: string): string {
  const elapsed = Date.now() - Date.parse(value);
  const days = Math.round(elapsed / 86_400_000);
  if (Math.abs(days) < 1) return "Today";
  if (Math.abs(days) === 1) return days > 0 ? "Yesterday" : "Tomorrow";
  return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-days, "day");
}
