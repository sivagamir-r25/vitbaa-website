import Link from "next/link";
import { GraduationCap, Heart, Landmark } from "lucide-react";
import Card from "@/components/ui/Card";

const contributionAreas = [
  {
    title: "Scholarship support",
    description: "Help students access educational opportunities through scholarship support.",
    Icon: GraduationCap,
  },
  {
    title: "Infrastructure",
    description: "Support campus facilities and resources that benefit the university community.",
    Icon: Landmark,
  },
  {
    title: "Outreach",
    description: "Contribute to alumni-led programs and initiatives serving the wider community.",
    Icon: Heart,
  },
];

export default function ContributionsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-ink">Contributions</h1>
        <p className="mt-1 text-sm text-muted">Explore ways to support VIT Bhopal students and community.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {contributionAreas.map(({ title, description, Icon }) => (
          <Card key={title}>
            <Icon size={22} className="text-primary" aria-hidden="true" />
            <h2 className="mt-4 font-semibold text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          </Card>
        ))}
      </div>
      <Card>
        <h2 className="text-lg font-semibold text-ink">How to contribute</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          To discuss a contribution, contact Alumni Affairs. Online payments are not available in this version.
        </p>
        <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-white hover:bg-primary-dark">
          Contact Alumni Affairs
        </Link>
      </Card>
    </div>
  );
}
