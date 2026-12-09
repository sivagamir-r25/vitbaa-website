import Card from "@/components/ui/Card";
import EmptyState from "@/components/shared/EmptyState";
import LeaderCard from "@/components/shared/LeaderCard";
import PageHeader from "@/components/shared/PageHeader";
import RichText from "@/components/shared/RichText";
import { getLeadership } from "@/lib/api/leadership";
import { getSiteSettings } from "@/lib/api/settings";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("About VITBAA", "Learn about VITBAA, its vision, mission, and leadership.");
}

export default async function AboutPage() {
  const [settings, leaders] = await Promise.all([
    getSiteSettings(),
    getLeadership(),
  ]);
  const hasContent = Boolean(
    settings?.about_text?.trim() ||
      settings?.vision?.trim() ||
      settings?.mission?.trim(),
  );

  return (
    <>
      <PageHeader
        title="About VITBAA"
        subtitle="A lasting connection between VIT Bhopal and its alumni."
      />
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {hasContent ? (
          <div className="grid gap-5 md:grid-cols-2">
            {settings?.about_text?.trim() && (
              <Reveal className="md:col-span-2"><Card className="md:col-span-2">
                <h2 className="text-2xl font-semibold text-ink">
                  About the association
                </h2>
                <div className="mt-4">
                  <RichText text={settings.about_text} />
                </div>
              </Card></Reveal>
            )}
            {settings?.vision?.trim() && (
              <Reveal><Card>
                <h2 className="text-xl font-semibold text-ink">Our vision</h2>
                <div className="mt-3"><RichText text={settings.vision} /></div>
              </Card></Reveal>
            )}
            {settings?.mission?.trim() && (
              <Reveal><Card>
                <h2 className="text-xl font-semibold text-ink">Our mission</h2>
                <div className="mt-3"><RichText text={settings.mission} /></div>
              </Card></Reveal>
            )}
          </div>
        ) : (
          <EmptyState
            title="About information is coming soon"
            text="Please check back for updates from VITBAA."
          />
        )}
        <div>
          <h2 className="mb-5 text-2xl font-semibold text-ink">Leadership</h2>
          {leaders.length === 0 ? (
            <EmptyState
              title="Leadership details are coming soon"
              text="Please check back later for updates from the VITBAA team."
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {leaders.map((leader, index) => (
                <Reveal key={leader.id} delay={(index % 4) as 0 | 1 | 2 | 3}><LeaderCard leader={leader} /></Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
