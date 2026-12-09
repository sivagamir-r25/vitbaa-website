import Link from "next/link";
import { ArrowUpRight, Award, CalendarDays, ClipboardList, LockKeyhole, UserRound } from "lucide-react";
import Card from "@/components/ui/Card";
import TiltCard from "@/components/ui/TiltCard";
import type { SessionStatus } from "@/context/SessionProvider";

const actions = [
  { label: "Update your profile", href: "/portal/profile", Icon: UserRound },
  { label: "Browse upcoming events", href: "/portal/events", Icon: CalendarDays },
  { label: "Share an achievement", href: "/portal/achievements", Icon: Award },
  { label: "Submit a request", href: "/portal/requests", Icon: ClipboardList },
];

export default function QuickActions({ status }: { status: SessionStatus }) {
  const enabled = status === "approved";
  return (
    <Card>
      <h2 className="text-lg font-semibold text-ink">Quick actions</h2>
      <p className="mt-1 text-sm text-muted">Get involved and make the most of your alumni network.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {actions.map(({ label, href, Icon }) => <TiltCard key={href} className="rounded-xl">
          {enabled ? <Link href={href} className="interactive-card flex min-h-14 items-center gap-3 rounded-xl border border-line p-4 text-sm font-medium text-ink hover:border-primary hover:bg-primary/5 focus-visible:outline-offset-2">
            <Icon size={19} className="shrink-0 text-primary" aria-hidden="true" />{label}<ArrowUpRight className="ml-auto text-muted" size={16} aria-hidden="true" />
          </Link> : <div aria-disabled="true" title="Available after profile approval" className="flex min-h-14 cursor-not-allowed items-center gap-3 rounded-xl border border-line bg-surface p-4 text-sm font-medium text-muted opacity-70">
            <Icon size={19} className="shrink-0" aria-hidden="true" />{label}<LockKeyhole className="ml-auto shrink-0" size={16} aria-hidden="true" />
          </div>}
        </TiltCard>)}
      </div>
    </Card>
  );
}
