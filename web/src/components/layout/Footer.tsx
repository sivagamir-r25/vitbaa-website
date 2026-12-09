import Image from "next/image";
import Link from "next/link";
import {
  AtSign,
  Camera,
  Link as LinkIcon,
  MapPin,
  Play,
  UsersRound,
  X,
} from "lucide-react";
import { getSiteSettings } from "@/lib/api/settings";
import { getFileUrl } from "@/lib/files";
import CopyrightYear from "./CopyrightYear";

const explore = [
  { label: "About", href: "/about" },
  { label: "Chapters", href: "/chapters" },
  { label: "Events", href: "/events" },
];
const engage = [
  { label: "Register", href: "/register" },
  { label: "Log in", href: "/login" },
];

export default async function Footer() {
  const settings = await getSiteSettings();
  const logo = getFileUrl(settings?.logo);
  const contacts = [
    { label: "Address", value: settings?.address, Icon: MapPin },
    { label: "Office", value: settings?.office_room, Icon: AtSign },
    { label: "Email", value: settings?.contact_email, Icon: AtSign },
  ].filter(
    (item): item is typeof item & { value: string } =>
      typeof item.value === "string" && item.value.trim().length > 0,
  );
  const socials = [
    { label: "LinkedIn", href: settings?.social_linkedin, Icon: LinkIcon },
    { label: "Instagram", href: settings?.social_instagram, Icon: Camera },
    { label: "Facebook", href: settings?.social_facebook, Icon: UsersRound },
    { label: "YouTube", href: settings?.social_youtube, Icon: Play },
    { label: "X", href: settings?.social_x, Icon: X },
  ].flatMap((item) =>
    item.href?.trim() ? [{ ...item, href: item.href.trim() }] : [],
  );

  return (
    <footer className="mt-auto bg-primary-dark text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-3 text-lg font-semibold text-white">
            {logo ? <Image src={logo} alt="" width={44} height={44} className="size-11 object-contain" /> : <span className="flex size-11 items-center justify-center rounded-xl bg-white/10 font-bold">V</span>}
            VIT Bhopal Alumni Association
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6">
            Connecting VIT Bhopal alumni across generations and around the world.
          </p>
        </div>
        <FooterLinks title="Explore" links={explore} />
        <FooterLinks title="Engage" links={engage} />
        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {contacts.map(({ label, value, Icon }) => (
              <li key={label} className="flex items-start gap-2">
                <Icon size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                {label === "Email" ? <a href={`mailto:${value.trim()}`} className="break-all hover:text-white">{value}</a> : <span>{value}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {socials.length > 0 && (
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-4 pb-8 sm:px-6 lg:px-8">
          <h2 className="text-sm font-semibold text-white">Follow us</h2>
          {socials.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10">
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs sm:px-6 lg:px-8">
          © <CopyrightYear year={new Date().getFullYear()} /> VIT Bhopal Alumni Association. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className="inline-flex min-h-11 items-center hover:text-white">{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
