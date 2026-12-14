import { CalendarCheck, Phone } from "lucide-react";
import { contact, hero, images } from "@/content/site";
import { HeroSlideshow } from "@/components/site/hero-slideshow";
import {
  Button,
  CenteredHeading,
  Container,
  CtaSkyline,
  EstateFeatures,
  ProjectCards,
  QuoteAndFaq,
  ServiceRows,
  StatsRow,
  Testimonials,
} from "@/components/site/sections";

// The headline's last word is set in gold.
const heroTitle = {
  lead: hero.title.slice(0, hero.title.lastIndexOf(" ")),
  last: hero.title.slice(hero.title.lastIndexOf(" ") + 1),
};

export default function HomePage() {
  return (
    <>
      {/* Cinematic full-screen hero: the header floats over it; stats sit on its bottom edge. */}
      <section className="relative flex min-h-[720px] flex-col overflow-hidden bg-brand-900 lg:min-h-[calc(100svh-65px)]">
        <HeroSlideshow slides={images.heroSlides} />
        {/* Grade: navy wash from the left, deep fade at the bottom, vignette, grain */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/60 to-brand-900/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/20 to-brand-900/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(4,11,32,0.65)_100%)]" />
        <div className="hero-grain pointer-events-none absolute inset-0" />

        <Container className="relative flex w-full flex-1 items-center pt-[96px] pb-6 short:pt-[80px] short:pb-3">
          <div className="max-w-[880px]">
            <p className="hero-rise flex items-center gap-3 font-heading text-[13px] font-bold tracking-[0.18em] text-accent-500 uppercase lg:text-[14px]" style={{ animationDelay: "150ms" }}>
              <span className="h-px w-10 bg-accent-500" aria-hidden />
              <span className="max-w-[640px] text-balance">{hero.kicker.replace(/^#/, "")}</span>
            </p>
            <h1 className="hero-rise mt-5 max-w-[800px] text-5xl leading-[1.04] font-bold tracking-tight text-white drop-shadow-[0_4px_30px_rgba(4,11,32,0.6)] sm:text-6xl lg:text-[78px] short:text-[56px]" style={{ animationDelay: "350ms" }}>
              {heroTitle.lead} <span className="text-accent-500">{heroTitle.last}</span>
            </h1>
            <p className="hero-rise mt-6 max-w-[580px] text-lg short:mt-4 short:text-base leading-relaxed text-white/85" style={{ animationDelay: "600ms" }}>{hero.text}</p>
            <div className="hero-rise mt-8 flex flex-wrap gap-3 short:mt-6" style={{ animationDelay: "800ms" }}>
              <Button href={contact.whatsappBooking}>Book Site Tour <CalendarCheck className="h-5 w-5" aria-hidden /></Button>
              <Button href={contact.callHref} variant="outline" dark>Call Us Today <Phone className="h-4 w-4" aria-hidden /></Button>
            </div>
          </div>
        </Container>
        <Container className="hero-rise relative w-full pb-6" style={{ animationDelay: "1000ms" }}>
          <StatsRow compact className="border-t border-white/20 pt-4 short:pt-1" />
        </Container>
      </section>

      <section className="py-[100px]">
        <Container>
          <CenteredHeading kicker="What we do" title="Our Services" />
          <div className="mt-16"><ServiceRows /></div>
        </Container>
      </section>

      <section className="bg-tp-light py-[100px]">
        <Container>
          <CenteredHeading
            kicker="Projects & Services"
            title="Ongoing & Completed Projects"
            text="Our services go beyond buying and selling. TrustPoint Realty offers a comprehensive suite of real estate services, including property management, valuation, and advisory services."
          />
          <div className="mt-14"><ProjectCards /></div>
        </Container>
      </section>

      <EstateFeatures />
      <CtaSkyline />
      <Testimonials />
      <QuoteAndFaq />
    </>
  );
}
