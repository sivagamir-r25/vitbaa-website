"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  ContactRound,
  Heart,
  Images,
  LayoutDashboard,
  Newspaper,
  UserPlus,
  UserRound,
  Video,
  X,
} from "lucide-react";

const portalLinks = [
  { label: "Dashboard", href: "/portal", Icon: LayoutDashboard },
  { label: "Profile", href: "/portal/profile", Icon: UserRound },
  { label: "Achievements", href: "/portal/achievements", Icon: Award },
  { label: "Requests", href: "/portal/requests", Icon: ClipboardList },
  { label: "Opportunities", href: "/portal/opportunities", Icon: BriefcaseBusiness },
  { label: "Events", href: "/portal/events", Icon: CalendarDays },
  { label: "Invite", href: "/portal/invite", Icon: UserPlus },
  { label: "Contributions", href: "/portal/contributions", Icon: Heart },
];

const browseLinks = [
  { label: "News", href: "/news", Icon: Newspaper },
  { label: "Gallery", href: "/gallery", Icon: Images },
  { label: "Videos", href: "/videos", Icon: Video },
  { label: "Contact", href: "/contact", Icon: ContactRound },
];

export default function PortalSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  return (
    <>
      <button type="button" aria-label="Close portal menu" onClick={onClose}
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity duration-200 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[264px] max-w-[calc(100vw-2rem)] flex-col overflow-y-auto border-r border-line bg-white px-4 py-6 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-8 flex items-center justify-between px-2">
          <Link href="/portal" onClick={onClose} className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary font-bold text-white">V</span>
            <span><span className="block text-sm font-bold text-primary">VITBAA</span><span className="block text-xs text-muted">Alumni Portal</span></span>
          </Link>
          <button type="button" onClick={onClose} aria-label="Close portal menu" className="flex size-11 items-center justify-center rounded-lg text-muted lg:hidden"><X size={20} /></button>
        </div>
        <nav aria-label="Portal navigation" className="flex flex-1 flex-col">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Portal</p>
          <div className="space-y-1">
            {portalLinks.map(({ label, href, Icon }) => {
              const active = pathname === href || (href !== "/portal" && pathname.startsWith(`${href}/`));
              return (
                <Link key={href} href={href} onClick={onClose} aria-current={active ? "page" : undefined}
                  className={`relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-offset-2 ${active ? "bg-primary text-white before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-full before:bg-accent" : "text-muted hover:bg-surface hover:text-primary"}`}>
                  <Icon size={18} aria-hidden="true" />{label}
                </Link>
              );
            })}
          </div>
          <div className="mt-5 border-t border-line pt-5">
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Browse</p>
            <div className="space-y-1">
              {browseLinks.map(({ label, href, Icon }) => (
                <Link key={href} href={href} onClick={onClose} aria-current={pathname === href ? "page" : undefined}
                  className={`relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-offset-2 ${pathname === href ? "bg-primary text-white before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-full before:bg-accent" : "text-muted hover:bg-surface hover:text-primary"}`}>
                  <Icon size={18} aria-hidden="true" />{label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}
