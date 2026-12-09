import { getSiteSettings } from "@/lib/api/settings";
import { Globe2, GraduationCap, UsersRound } from "lucide-react";
import RichText from "@/components/shared/RichText";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWave from "@/components/ui/SectionWave";
import EmptyState from "@/components/shared/EmptyState";
import Reveal from "@/components/ui/Reveal";

const highlights = [
  { title: "Academic community", note: "A network across cohorts", Icon: GraduationCap },
  { title: "Global connections", note: "Across cities and countries", Icon: Globe2 },
  { title: "Institutional engagement", note: "Events, mentoring, and support", Icon: UsersRound },
];

export default async function About() {
  const settings = await getSiteSettings();
  const about = settings?.about_text?.trim();
  const vision = settings?.vision?.trim();
  const mission = settings?.mission?.trim();
  return (
    <section id="about" className="bg-grid relative bg-primary-dark text-white">
      <div className="absolute inset-x-0 top-0"><SectionWave fill="var(--surface)" flip /></div>
      <div className="absolute inset-x-0 bottom-0"><SectionWave fill="white" /></div>
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading eyebrow="About VITBAA" title="VIT Bhopal University Alumni Association" className="section-heading-light" />
            {about ? <div className="mt-5 max-w-2xl"><RichText text={about} /></div> : <div className="mt-5"><EmptyState title="About VITBAA" text="Association information will appear here when published." /></div>}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map(({ title, note, Icon }, index) => (
                <Reveal key={title} delay={(index % 4) as 0 | 1 | 2 | 3}>
                <article className="interactive-card h-full rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                  <Icon size={20} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-xs leading-5 text-white/70">{note}</p>
                </article>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {vision && <Reveal delay={1}><article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"><h2 className="text-xs font-semibold uppercase tracking-wide text-accent">Our vision</h2><div className="mt-3"><RichText text={vision} /></div></article></Reveal>}
            {mission && <Reveal delay={2}><article className="h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"><h2 className="text-xs font-semibold uppercase tracking-wide text-accent">Our mission</h2><div className="mt-3"><RichText text={mission} /></div></article></Reveal>}
            {!vision && !mission && <EmptyState title="Vision and mission" text="VITBAA’s vision and mission will appear here when published." />}
          </div>
        </div>
      </div>
    </section>
  );
}
