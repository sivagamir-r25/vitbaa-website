import {
  BriefcaseBusiness,
  CalendarDays,
  Globe2,
  Handshake,
  HeartHandshake,
  UsersRound,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";

const features = [
  ["Alumni network", "Reconnect with classmates across batches, cities, and professional fields.", UsersRound],
  ["Regional chapters", "Stay connected with local alumni communities and chapter activities.", Globe2],
  ["Mentorship", "Guide students or learn from experienced alumni in your field.", Handshake],
  ["Events and reunions", "Join reunions, webinars, and campus events throughout the year.", CalendarDays],
  ["Career opportunities", "Share roles, recruit talent, and discover referrals in the network.", BriefcaseBusiness],
  ["Give back", "Support initiatives that empower the next generation of VITians.", HeartHandshake],
] as const;

export default function Highlights() {
  return (
    <section id="features" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-9 max-w-2xl">
          <SectionHeading eyebrow="What we offer" title="Everything you need to stay connected" text="One platform that brings VIT Bhopal alumni, students, and the institution closer together." />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([title, description, Icon], index) => (
            <Reveal key={title} delay={(index % 4) as 0 | 1 | 2 | 3}>
            <TiltCard className="h-full">
            <article className="interactive-card group relative h-full rounded-2xl border border-line bg-white p-6 hover:border-primary">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/80 to-primary text-white"><Icon size={20} aria-hidden="true" /></span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
                <span className="absolute right-5 top-5 text-xs font-semibold text-muted/60">{String(index + 1).padStart(2, "0")}</span>
              </article>
            </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
