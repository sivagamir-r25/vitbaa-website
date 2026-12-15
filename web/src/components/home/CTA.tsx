import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Magnetic from "@/components/ui/Magnetic";

export default function CTA() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="bg-mesh relative mx-4 overflow-hidden rounded-3xl px-4 py-14 text-center text-white sm:mx-6 sm:px-8 md:py-20 lg:mx-auto lg:max-w-6xl">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-accent/25 blur-3xl" />
        <Reveal className="relative mx-auto max-w-3xl">
          <SectionHeading
            eyebrow="Join VITBAA"
            title="Join your alumni network today"
            text="Create your profile to connect, share memories, and exchange opportunities with fellow VIT Bhopal alumni."
            align="center"
            className="section-heading-light"
          />
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Magnetic><Button href="/register" variant="outline" className="bg-white text-primary hover:border-primary" >Register now</Button></Magnetic>
            <Magnetic><Button href="/login" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">Existing member? Log in</Button></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
