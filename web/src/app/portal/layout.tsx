"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/context/SessionProvider";
import PortalSidebar from "@/components/portal/PortalSidebar";
import PortalTopbar from "@/components/portal/PortalTopbar";
import Skeleton from "@/components/ui/Skeleton";

export default function PortalLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, user, pathname, router]);

  if (loading || !user) {
    return (
      <main className="min-h-screen bg-surface p-6" role="status" aria-label="Loading portal">
        <div className="mx-auto max-w-3xl space-y-4"><Skeleton height="3rem" /><Skeleton height="16rem" /></div>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen min-w-0 bg-surface">
      <PortalSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <PortalTopbar onMenu={() => setSidebarOpen(true)} />
        <main className="mx-auto w-full max-w-6xl min-w-0 flex-1 space-y-6 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
