import { Mail, MapPin, Phone } from "lucide-react";
import Card from "@/components/ui/Card";
import PageHeader from "@/components/shared/PageHeader";
import ContactRequestAction from "@/components/contact/ContactRequestAction";
import { getPublicContactDetails, type PublicContactDetails } from "@/lib/api/content";
import { pageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Alert from "@/components/ui/Alert";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("Contact VITBAA", "Contact the VIT Bhopal Alumni Association and Alumni Affairs team.");
}

export default async function ContactPage() {
  let settings: PublicContactDetails = { address: null, officeRoom: null, email: null };
  let failed = false;
  try {
    settings = await getPublicContactDetails();
  } catch (error) {
    failed = true;
    console.error("Could not load VITBAA contact settings.", error);
  }

  const address = settings.address?.trim();
  const office = settings.officeRoom?.trim();
  const email = settings.email?.trim();
  return <>
    <PageHeader showDashboardLink title="Contact VITBAA" subtitle="We’re here to help alumni stay connected with VIT Bhopal." />
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      {failed && <Alert type="error">Some contact details could not be loaded. Please try again later.</Alert>}
      <Card>
        <h2 className="text-lg font-semibold text-ink">VIT Bhopal Alumni Association</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          <p className="flex items-start gap-3 text-sm leading-6 text-muted"><MapPin size={18} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><span><strong className="text-ink">Address</strong><br />{address || "Office address will be published here soon."}</span></p>
          <p className="flex items-start gap-3 text-sm leading-6 text-muted"><Phone size={18} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><span><strong className="text-ink">Office</strong><br />{office || "Office location details will be published here soon."}</span></p>
          <p className="flex items-start gap-3 text-sm leading-6 text-muted"><Mail size={18} className="mt-1 shrink-0 text-primary" aria-hidden="true" /><span><strong className="text-ink">Email</strong><br />{email ? <a href={`mailto:${email}`} className="break-all text-primary hover:text-primary-dark">{email}</a> : "Contact email will be published here soon."}</span></p>
        </div>
      </Card>
      <ContactRequestAction />
    </section>
  </>;
}
