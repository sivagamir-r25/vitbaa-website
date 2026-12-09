const styles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  new: "bg-sky-50 text-sky-700",
  in_review: "bg-indigo-50 text-indigo-700",
  sent: "bg-sky-50 text-sky-700",
  registered: "bg-emerald-50 text-emerald-700",
  none: "bg-surface text-muted",
};

export default function Badge({ status, label }: { status: string; label?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${styles[status] ?? "bg-surface text-muted"}`}
    >
      {label ?? status.replaceAll("_", " ")}
    </span>
  );
}
