import type { ReactNode } from "react";
import BackToTop from "@/components/ui/BackToTop";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import CursorGlow from "@/components/ui/CursorGlow";
import PageTransition from "@/components/ui/PageTransition";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <CursorGlow />
      <ScrollProgress />
      <Header />
      <main className="flex-1"><PageTransition>{children}</PageTransition></main>
      <Footer />
      <BackToTop />
    </>
  );
}
