import type { LucideIcon } from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import Badge from "@/components/ui/Badge";

export default function StatCard({
  label,
  value,
  suffix = "",
  Icon,
  badgeStatus,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  Icon: LucideIcon;
  badgeStatus?: string;
}) {
  return (
    <article className="interactive-card rounded-2xl border border-line bg-white p-4 shadow-sm hover:shadow-md sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-muted">{label}</p>
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={19} aria-hidden="true" />
        </span>
      </div>
      <div className="mt-4">{badgeStatus ? <Badge status={badgeStatus} label={String(value)} /> :
        <p className="text-3xl font-semibold tracking-tight text-ink">{typeof value === "number" ? <CountUp to={value} suffix={suffix} /> : value}</p>}</div>
    </article>
  );
}
