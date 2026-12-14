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

export default function HomePage() {
  return (
    <>
      {/* Full-bleed hero: the header floats over it; stats sit on its bottom edge. */}
      <section className="relative flex min-h-[720px] flex-col bg-brand-900 lg:min-h-[860px]">
        <HeroSlideshow slides={images.heroSlides} />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/70 to-brand-900/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-transparent to-brand-900/40" />
        <Container className="relative flex w-full flex-1 items-center pt-[110px] pb-10">
          <div className="max-w-[720px]">
            <p className="font-heading text-[15px] font-bold tracking-wide text-accent-500 uppercase lg:text-[17px]">{hero.kicker.replace(/^#/, "")}</p>
            <h1 className="mt-5 text-5xl leading-[1.08] font-bold text-white sm:text-6xl lg:text-[76px]">{hero.title}</h1>
            <p className="mt-6 max-w-[600px] text-lg leading-relaxed text-white/85">{hero.text}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={contact.whatsappBooking}>Book Site Tour <CalendarCheck className="h-5 w-5" aria-hidden /></Button>
              <Button href={contact.callHref} variant="outline" dark>Call Us Today <Phone className="h-4 w-4" aria-hidden /></Button>
            </div>
          </div>
        </Container>
        <Container className="relative w-full pb-6">
          <StatsRow className="border-t border-white/20 pt-4" />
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
