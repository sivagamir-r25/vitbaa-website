import { AlertTriangle, Clock3 } from "lucide-react";
import type { SessionStatus } from "@/context/SessionProvider";

export default function ApprovalBanner({ status }: { status: SessionStatus }) {
  if (status !== "pending" && status !== "rejected") return null;
  const pending = status === "pending";
  const Icon = pending ? Clock3 : AlertTriangle;
  return (
    <div role="status" className={`flex items-start gap-3 rounded-2xl border p-4 ${pending ? "border-amber-200 bg-amber-50 text-amber-900" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
      <Icon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div>
        <p className="text-sm font-semibold">{pending ? "Your profile is awaiting approval" : "Your profile needs an update"}</p>
        <p className="mt-1 text-sm opacity-80">{pending ? "We’ll let you know once your alumni membership has been reviewed." : "Please contact the alumni team for help with your application."}</p>
      </div>
    </div>
  );
}
