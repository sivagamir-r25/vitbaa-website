"use client";

import Image from "next/image";
import clsx from "clsx";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "About", href: "/about" },
  { label: "Chapters", href: "/chapters" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
  { label: "Make an Impact", href: "/#give-back" },
];
const navLinkClass =
  "nav-underline inline-flex min-h-11 items-center text-sm font-medium text-muted transition-colors hover:text-primary";

export default function HeaderNavigation({
  logoUrl,
  contactEmail,
}: {
  logoUrl: string | null;
  contactEmail: string | null;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeMenu} aria-label="VITBAA home" className="flex shrink-0 items-center gap-3">
          {logoUrl ? (
            <Image src={logoUrl} alt="" width={44} height={44} className="size-11 object-contain" />
          ) : (
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-lg font-bold text-white">V</span>
          )}
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-wide text-primary">VITBAA</span>
            <span className="block text-xs text-muted">Alumni Association</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className={navLinkClass}>{link.label}</Link>)}
          {contactEmail && <a href={`mailto:${contactEmail}`} className={navLinkClass}>Nominate Alumni</a>}
        </nav>
        <Link href="/login" className="hidden min-h-11 items-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark lg:inline-flex">
          Member Log in
        </Link>
        <button type="button" className="flex size-11 items-center justify-center rounded-xl border border-line text-primary xl:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </div>
      <div className={clsx("grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 xl:hidden", menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
        <nav id="mobile-navigation" aria-label="Mobile navigation" aria-hidden={!menuOpen} inert={!menuOpen} className="min-h-0 overflow-hidden border-t border-line bg-white px-4 sm:px-6">
          <div className={clsx("mx-auto flex max-w-6xl flex-col gap-1", menuOpen ? "py-4" : "py-0")}>
            {links.map((link) => <Link key={link.href} href={link.href} className={navLinkClass} onClick={closeMenu}>{link.label}</Link>)}
            {contactEmail && <a href={`mailto:${contactEmail}`} className={navLinkClass} onClick={closeMenu}>Nominate Alumni</a>}
            <Link href="/login" onClick={closeMenu} className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white">Member Log in</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
