"use client";

import { Menu } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/context/SessionProvider";
import Alert from "@/components/ui/Alert";

const badgeStyles = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  rejected: "bg-rose-50 text-rose-700",
  none: "bg-surface text-muted",
};

export default function PortalTopbar({ onMenu }: { onMenu: () => void }) {
  const { user, profile, status, signOut } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [error, setError] = useState("");
  const name = profile?.fullName || [user?.first_name, user?.last_name].filter(Boolean).join(" ") || "";
  const initials = name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  const pageName = pathname.split("/").filter(Boolean).pop()?.replaceAll("-", " ");
  const title = pathname === "/portal" ? "Dashboard" : pageName || "Dashboard";

  async function handleSignOut() {
    setError("");
    try {
      await signOut();
    } catch {
      setError("We couldn’t sign you out. Please try again.");
    } finally {
      router.replace("/");
      router.refresh();
    }
  }

  return (
    <>
      <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-line bg-white/90 px-4 backdrop-blur-md sm:px-6">
        <button type="button" onClick={onMenu} aria-label="Open portal navigation" className="flex size-11 items-center justify-center rounded-xl border border-line text-primary lg:hidden"><Menu size={20} /></button>
        <h1 className="truncate text-base font-semibold capitalize text-ink sm:text-lg">{title}</h1>
        <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-4">
          <span className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${badgeStyles[status]}`}>{status === "none" ? "Profile needed" : status}</span>
          <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{initials || "V"}</span>
          <div className="hidden min-w-0 sm:block"><p className="max-w-40 truncate text-sm font-semibold text-ink">{name}</p><p className="max-w-48 truncate text-xs text-muted">{user?.email}</p></div>
          <button type="button" onClick={handleSignOut} className="inline-flex min-h-11 items-center rounded-full border border-line px-3 text-sm font-semibold text-primary hover:border-primary sm:px-4">Logout</button>
        </div>
      </header>
      {error && <div className="px-4 pt-3 sm:px-6"><Alert type="error">{error}</Alert></div>}
    </>
  );
}
