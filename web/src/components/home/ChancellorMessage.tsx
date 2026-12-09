import { Quote } from "lucide-react";
import { getSiteSettings } from "@/lib/api/settings";
import { getFileUrl } from "@/lib/files";
import ContentImage from "@/components/shared/ContentImage";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import EmptyState from "@/components/shared/EmptyState";
import SectionWave from "@/components/ui/SectionWave";

export default async function ChancellorMessage() {
  const settings = await getSiteSettings();
  const paragraphs = settings?.chancellor_message
    ?.split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean) ?? [];
  const photo = getFileUrl(settings?.chancellor_photo);
  const name = settings?.chancellor_name?.trim();
  const title = settings?.chancellor_title?.trim();
  const quote = settings?.chancellor_quote?.trim();

  const hasProfile = Boolean(name || title || quote || photo);
  const hasContent = hasProfile || paragraphs.length > 0;

  return (
    <section id="chancellor" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="absolute inset-x-0 top-0"><SectionWave fill="var(--primary-dark)" flip /></div>
      <div className={`relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-7 sm:px-6 lg:px-8 ${hasProfile ? "lg:grid-cols-[0.8fr_1.2fr]" : ""}`}>
        {hasProfile && (
          <Reveal className="w-full">
            <div className="mx-auto max-w-sm">
              <Card className="relative text-center">
                <span aria-hidden="true" className="absolute left-4 top-1 font-serif text-8xl leading-none text-primary/10">“</span>
                <div className="relative mx-auto max-w-64">
                  <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl border-2 border-accent" />
                  {photo ? (
                    <ContentImage src={photo} alt={name || "Chancellor"} className="relative aspect-square rounded-2xl" sizes="256px" />
                  ) : (
                    <div className="relative flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-accent/20 text-6xl font-semibold text-primary">
                      {(name || "VITBAA").split(/\s+/).map((part) => part[0]).slice(-2).join("")}
                    </div>
                  )}
                </div>
                {name && <h2 className="mt-6 text-xl font-semibold text-ink">{name}</h2>}
                {title && <p className="mt-1 text-sm text-muted">{title}</p>}
                {quote && <p className="mt-5 flex items-center justify-center gap-2 text-sm italic text-primary"><Quote size={16} aria-hidden="true" />{quote}</p>}
              </Card>
            </div>
          </Reveal>
        )}
        <Reveal delay={1}>
            <SectionHeading eyebrow="Chancellor’s message" title="A message of unity and growth" />
            {paragraphs.length > 0 ? (
              <div className="mt-5 space-y-4 text-sm leading-7 text-muted">
                {paragraphs.map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph}</p>)}
              </div>
            ) : !hasContent && <div className="mt-5"><EmptyState title="Message coming soon" text="The Chancellor’s message will be shared here when published." /></div>}
        </Reveal>
      </div>
    </section>
  );
}
