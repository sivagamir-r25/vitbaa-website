import { CalendarDays, CheckCircle2, UserRound, ClipboardList } from "lucide-react";
import StatCard from "@/components/ui/StatCard";
import Skeleton from "@/components/ui/Skeleton";
import Reveal from "@/components/ui/Reveal";
import type { AlumniProfile } from "@/lib/api/profile";
import type { SessionStatus } from "@/context/SessionProvider";

const completionFields: (keyof AlumniProfile)[] = [
  "fullName", "registrationNumber", "degree", "graduationYear", "primaryMobile",
  "alternateMobile", "alternateEmail", "currentCompany", "designation", "city",
  "country", "linkedinUrl",
];

export function getProfileCompletion(profile: AlumniProfile | null): number {
  if (!profile) return 0;
  const complete = completionFields.filter((field) => {
    const value = profile[field];
    return value !== null && value !== undefined && String(value).trim() !== "";
  }).length;
  return Math.round((complete / completionFields.length) * 100);
}

export default function StatsRow({
  profile,
  status,
  eventCount,
  openRequests,
  loading,
  requestError,
}: {
  profile: AlumniProfile | null;
  status: SessionStatus;
  eventCount: number | null;
  openRequests: number | null;
  loading: boolean;
  requestError: boolean;
}) {
  const completion = getProfileCompletion(profile);
  return (
    <section aria-label="Your alumni dashboard stats" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {loading ? Array.from({ length: 4 }, (_, index) => <div key={index} className="rounded-2xl border border-line bg-white p-4 shadow-sm sm:p-5"><Skeleton height="1rem" /><div className="mt-4"><Skeleton height="2rem" /></div></div>) : <>
        <Reveal delay={0}><div><StatCard label="Profile completion" value={completion} suffix="%" Icon={UserRound} /><div className="mx-4 -mt-2 h-1 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${completion}%` }} /></div></div></Reveal>
        <Reveal delay={1}><StatCard label="Approval status" value={status === "none" ? "Not submitted" : status} Icon={CheckCircle2} badgeStatus={status} /></Reveal>
        <Reveal delay={2}><StatCard label="Upcoming events" value={eventCount ?? 0} Icon={CalendarDays} /></Reveal>
        <Reveal delay={3}><StatCard label="Open requests" value={requestError ? "Unavailable" : openRequests ?? 0} Icon={ClipboardList} /></Reveal>
      </>}
    </section>
  );
}
