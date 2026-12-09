import {
  ArrowRight,
  BriefcaseBusiness,
  HandCoins,
  HandHeart,
  Heart,
  UserRoundPlus,
  UsersRound,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionWave from "@/components/ui/SectionWave";

const groups = [
  {
    title: "Contribute to the community",
    actions: [
      ["Fund raising", "Help support initiatives that strengthen our alumni community.", "/contact", "Get in touch", HandCoins],
      ["Contributions", "Support student welfare programs and scholarships.", "/contact", "Learn more", Heart],
    ],
  },
  {
    title: "Share your experience",
    actions: [
      ["Volunteer", "Give your time and expertise to support VIT Bhopal students.", "/portal/requests", "Get involved", HandHeart],
      ["Be a mentor", "Help shape the careers of aspiring VITians.", "/portal/requests", "Become a mentor", UsersRound],
    ],
  },
  {
    title: "Create opportunities",
    actions: [
      ["Share opportunities", "Post jobs and internships for alumni and students.", "/portal/opportunities", "Share an opportunity", BriefcaseBusiness],
      ["Recruit VIT graduates", "Connect your organization with talented VIT graduates.", "/portal/requests", "Recruit with us", UserRoundPlus],
    ],
  },
] as const;

export default function GivingBack() {
  return (
    <section id="give-back" className="relative bg-white py-16 md:py-24">
      <div className="absolute inset-x-0 top-0"><SectionWave fill="var(--surface)" flip /></div>
      <div className="relative mx-auto max-w-6xl px-4 pt-7 sm:px-6 lg:px-8">
        <Reveal className="mb-9 max-w-2xl">
          <SectionHeading eyebrow="Give back" title="Make an impact" text="Give back to the community that shaped your career. Every contribution, whether big or small, matters." />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 4) as 0 | 1 | 2 | 3}>
              <Card className={`h-full ${index === 1 ? "!bg-primary text-white lg:-translate-y-2 lg:border-primary" : ""}`}>
                <h3 className={`text-lg font-semibold ${index === 1 ? "text-white" : "text-ink"}`}>{group.title}</h3>
                <div className="mt-4 space-y-5">
                  {group.actions.map(([title, description, href, label, Icon]) => (
                    <div key={title} className="border-t border-current/10 pt-4">
                      <span className={`flex size-10 items-center justify-center rounded-xl ${index === 1 ? "bg-white/10 text-accent" : "bg-primary/10 text-primary"}`}><Icon size={20} aria-hidden="true" /></span>
                      <h4 className={`mt-3 text-sm font-semibold ${index === 1 ? "text-white" : "text-ink"}`}>{title}</h4>
                      <p className={`mt-1 text-sm leading-6 ${index === 1 ? "text-white/75" : "text-muted"}`}>{description}</p>
                      <Button href={href} variant="outline" className={`mt-3 ${index === 1 ? "border-white/30 bg-white/10 text-white hover:bg-white/20" : ""}`}>
                        {label}<ArrowRight size={15} className="ml-2" aria-hidden="true" />
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
