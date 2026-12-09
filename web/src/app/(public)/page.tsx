import { Suspense } from "react";
import About from "@/components/home/About";
import CTA from "@/components/home/CTA";
import ChancellorMessage from "@/components/home/ChancellorMessage";
import ChaptersPreview from "@/components/home/ChaptersPreview";
import DistinguishedAlumni from "@/components/home/DistinguishedAlumni";
import EventsPreview from "@/components/home/EventsPreview";
import GivingBack from "@/components/home/GivingBack";
import Hero from "@/components/home/Hero";
import Highlights from "@/components/home/Highlights";
import Leadership from "@/components/home/Leadership";
import SectionFallback from "@/components/home/SectionFallback";
import Spotlights from "@/components/home/Spotlights";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";

export const revalidate = 60;
export function generateMetadata(): Metadata {
  return pageMetadata("VIT Bhopal Alumni Association", "Connect with VIT Bhopal alumni, discover events, and stay involved.");
}

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<SectionFallback />}><Hero /></Suspense>
      <Suspense fallback={<SectionFallback />}><ChancellorMessage /></Suspense>
      <Suspense fallback={<SectionFallback />}><Leadership /></Suspense>
      <Suspense fallback={<SectionFallback />}><About /></Suspense>
      <Highlights />
      <Suspense fallback={<SectionFallback />}><DistinguishedAlumni /></Suspense>
      <Suspense fallback={<SectionFallback />}><Spotlights /></Suspense>
      <Suspense fallback={<SectionFallback />}><EventsPreview /></Suspense>
      <Suspense fallback={<SectionFallback />}><ChaptersPreview /></Suspense>
      <GivingBack />
      <CTA />
    </>
  );
}
