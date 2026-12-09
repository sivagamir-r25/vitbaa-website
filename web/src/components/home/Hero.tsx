import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Handshake,
  UsersRound,
} from "lucide-react";
import { getSiteSettings } from "@/lib/api/settings";
import { getHeroSlides } from "@/lib/api/hero";
import HeroSlides from "@/components/home/HeroSlides";
import MouseGlow from "@/components/home/MouseGlow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Magnetic from "@/components/ui/Magnetic";

const benefits = [
  { text: "Connect with VIT Bhopal graduates across the globe", Icon: UsersRound },
  { text: "Find mentorship and professional networking", Icon: Handshake },
  { text: "Discover events, opportunities, and career growth", Icon: BriefcaseBusiness },
];

export default async function Hero() {
  const [settings, slides] = await Promise.all([
    getSiteSettings(),
    getHeroSlides(),
  ]);
  const title = settings?.hero_title?.trim() || "Where VIT Bhopal alumni connect and thrive";

  return (
    <section className="bg-mesh bg-grid relative isolate overflow-hidden text-white">
      <div aria-hidden="true" className="absolute -right-24 -top-24 z-0 size-96 rounded-full bg-accent/25 blur-3xl animate-float" />
      <div aria-hidden="true" className="absolute -bottom-40 left-1/3 z-0 size-80 rounded-full bg-white/10 blur-3xl animate-float delay-2" />
      <MouseGlow />
      <div className="relative z-10 mx-auto flex max-w-6xl items-center px-4 py-16 sm:px-6 md:py-24 lg:min-h-[80vh] lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="text-center lg:text-left">
            <Reveal>
              <div className="mx-auto max-w-3xl lg:mx-0">
                <SectionHeading eyebrow="Official Alumni Network" title={title} align="center" level={1} className="section-heading-light hero-section-heading" />
              </div>
            </Reveal>
            {settings?.hero_text?.trim() && (
              <Reveal delay={1}>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8 lg:mx-0">{settings.hero_text}</p>
              </Reveal>
            )}
            <Reveal delay={2}>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <Magnetic><Link href="/register" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary hover:bg-white/90">
                  Join the Network <ArrowRight size={16} aria-hidden="true" />
                </Link></Magnetic>
                <Magnetic><Link href="/#about" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20">
                  Explore VITBAA
                </Link></Magnetic>
              </div>
            </Reveal>
            <ul className="mx-auto mt-8 max-w-lg space-y-3 text-left lg:hidden">
              {benefits.map(({ text, Icon }) => (
                <li key={text} className="flex items-center gap-3 text-sm leading-6 text-white/85">
                  <Icon size={18} className="shrink-0 text-accent" aria-hidden="true" />{text}
                </li>
              ))}
            </ul>
          </div>
          {slides.length > 0 ? <HeroSlides slides={slides} /> : (
            <aside className="hidden rounded-3xl border border-white/15 bg-white/10 p-8 shadow-xl shadow-primary-dark/20 backdrop-blur-md lg:block">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Key benefits</span>
              <h2 className="mt-3 text-2xl font-semibold text-white">Alumni worldwide</h2>
              <p className="mt-2 text-sm text-white/75">One community. Lifelong connections.</p>
              <ul className="mt-8 space-y-5">
                {benefits.map(({ text, Icon }) => (
                  <li key={text} className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-accent"><Icon size={19} aria-hidden="true" /></span>
                    <p className="pt-1.5 text-sm leading-6 text-white/85">{text}</p>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}
