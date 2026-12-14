import Link from "next/link";
import type React from "react";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, CalendarCheck, ChevronRight, MapPin, Plus, Quote } from "lucide-react";
import { contact, estateFeatures, estates, faqs, images, services, stats, testimonials, whyChoose } from "@/content/site";
import { Icon } from "./icons";
import { IllustrativeTag, Skyline } from "./brand";
import { QuoteForm } from "./quote-form";
import { CountUp } from "./motion";

/* eslint-disable @next/next/no-img-element -- static images from public/images */

export const Container = ({ children, className = "", style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) => (
  <div className={`mx-auto max-w-[1240px] px-5 ${className}`} style={style}>{children}</div>
);

const shadow = "shadow-[0_18px_50px_-24px_rgba(4,11,32,0.28)]";

/** Stagger delay for the nth item of a revealed group. */
const stagger = (i: number, step = 110): CSSProperties => ({ ["--reveal-delay" as string]: `${i * step}ms` });

/**
 * Buttons come in pairs, as in the reference designs: a solid gold one and
 * an outline one. `dark` is for use on navy/photo backgrounds.
 */
export function Button({
  href,
  children,
  variant = "solid",
  dark = false,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  dark?: boolean;
  external?: boolean;
}) {
  const base =
    "group/btn inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[15px] font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 [&_svg]:transition-transform [&_svg]:duration-200 hover:[&_svg]:translate-x-0.5 hover:[&_svg]:-rotate-6";
  const cls =
    variant === "solid"
      ? `${base} bg-accent-500 text-brand-900 hover:bg-accent-600 hover:shadow-[0_12px_24px_-12px_rgba(245,163,24,0.8)]`
      : dark
        ? `${base} border border-white/70 text-white hover:bg-white hover:text-brand-900`
        : `${base} border border-zinc-300 bg-white text-accent-700 hover:border-accent-500`;
  const isExternal = external ?? /^(https?:|tel:|mailto:)/.test(href);
  return isExternal ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={cls}>{children}</a>
  ) : (
    <Link href={href} className={cls}>{children}</Link>
  );
}

/** Kept for existing pages: a solid gold button. */
export function GoldButton({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  return <Button href={href} external={external}>{children}</Button>;
}

/** The banner at the top of every inner page (the header overlays it). */
export function PageHero({ title, image = images.pageHero }: { title: string; image?: string }) {
  return (
    <section className="relative flex h-[400px] items-end bg-brand-900 bg-cover bg-center sm:h-[476px]" style={{ backgroundImage: `url("${image}")` }}>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/75 to-brand-900/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 to-transparent" />
      <Container className="relative w-full pb-16 sm:pb-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/75">
          <Link href="/" className="hover:text-accent-500">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="text-accent-500">{title}</span>
        </nav>
        <h1 className="mt-3 text-5xl font-bold text-white sm:text-6xl lg:text-[72px] lg:leading-[1.1]">{title}</h1>
      </Container>
    </section>
  );
}

/** Small coloured line above a heading. Orange on light backgrounds (readable), gold on dark. */
export function Kicker({ children, className = "text-tp-orange" }: { children: ReactNode; className?: string }) {
  return <p className={`font-heading text-[20px] font-bold ${className}`}>{children}</p>;
}

/** Heading on the left, supporting text on the right (used across the site). */
export function SplitHeading({ kicker, title, text, kickerClass }: { kicker: string; title: string; text: string; kickerClass?: string }) {
  return (
    <Container className="grid gap-6 py-[60px] md:grid-cols-2 md:gap-[40px]">
      <div data-reveal>
        <Kicker className={kickerClass}>{kicker}</Kicker>
        <h2 className="mt-3 text-4xl leading-tight font-bold text-brand-900 lg:text-[44px]">{title}</h2>
      </div>
      <p className="self-end leading-7 md:pb-2" data-reveal style={stagger(1, 150)}>{text}</p>
    </Container>
  );
}

/** Centred section heading with a subtitle. */
export function CenteredHeading({ title, text, kicker }: { title: string; text?: ReactNode; kicker?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center" data-reveal>
      {kicker && <Kicker>{kicker}</Kicker>}
      <h2 className="mt-2 text-4xl font-bold text-brand-900 lg:text-[44px]">{title}</h2>
      {text && <p className="mt-4 leading-7">{text}</p>}
    </div>
  );
}

const serviceKickers = ["Estate Development", "Consultation", "Real Estate Investment"];
const serviceHeadlines = [
  "Sustainable estates with world-class amenities.",
  "Guidance for every step of your property journey.",
  "Smart investing, with an expert team beside you.",
];

/** Homepage services as alternating image/text rows. */
export function ServiceRows() {
  return (
    <div className="space-y-20 lg:space-y-28">
      {services.map((s, i) => (
        <div key={s.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div data-reveal={i % 2 ? "right" : "left"} className={`overflow-hidden rounded-2xl ${shadow} ${i % 2 ? "lg:order-2" : ""}`}>
            <img src={s.image} alt={s.title} loading="lazy" className="aspect-[4/3] w-full bg-zinc-100 object-cover transition duration-700 hover:scale-105" />
          </div>
          <div data-reveal style={stagger(1, 160)}>
            <Kicker>{serviceKickers[i]}</Kicker>
            <h3 className="mt-3 text-3xl leading-tight font-bold text-brand-900 lg:text-[40px]">{serviceHeadlines[i]}</h3>
            <p className="mt-6 leading-7">{s.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={contact.whatsappBooking}>Book Site Tour</Button>
              <Button href="/services" variant="outline">See Details</Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ServiceCards() {
  return (
    <div className="grid gap-[30px] md:grid-cols-3">
      {services.map((s) => (
        <article key={s.title} className={`overflow-hidden rounded-2xl bg-white ${shadow}`}>
          <img src={s.image} alt={s.title} loading="lazy" className="aspect-[370/244] w-full bg-zinc-100 object-cover" />
          <div className="p-7">
            <h3 className="text-[24px] font-bold text-brand-900">{s.title}</h3>
            <p className="mt-3 leading-7">{s.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Estate cards in the style of a "featured properties" grid. */
export function ProjectCards() {
  return (
    <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
      {estates.map((e) => (
        <article key={e.slug} className="group" data-reveal style={stagger(estates.indexOf(e) % 2, 140)}>
          <Link href={`/${e.slug}`} className="relative block overflow-hidden rounded-2xl transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_24px_50px_-24px_rgba(4,11,32,0.45)]">
            <img src={e.image} alt="" loading="lazy" className="aspect-[4/3] w-full bg-zinc-200 object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute top-4 left-4 rounded-md bg-white/85 px-2.5 py-1 text-xs font-semibold text-brand-900 backdrop-blur">Estate Package</span>
            <IllustrativeTag />
          </Link>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="text-[22px] font-bold text-brand-900">{e.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-[15px]"><MapPin className="h-4 w-4 text-tp-orange" aria-hidden />{e.location}</p>
            </div>
            <Link href={`/${e.slug}`} className="mt-1 flex items-center gap-1.5 text-[15px] font-semibold text-accent-700 hover:text-brand-900">
              View details <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

/** The four headline numbers, divided by thin lines. */
export function StatsRow({ className = "", compact = false }: { className?: string; compact?: boolean }) {
  return (
    <div className={`grid grid-cols-2 lg:grid-cols-4 ${className}`}>
      {stats.map((s, i) => (
        <div key={s.label} className={`px-4 py-5 text-center ${compact ? "short:py-2" : ""} ${i % 2 ? "border-l border-white/20" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
          <div className={`font-heading text-4xl font-bold text-white lg:text-[46px] ${compact ? "short:text-[34px]" : ""}`}>
            <CountUp value={s.value} delay={(compact ? 1000 : 0) + i * 120} />
          </div>
          <div className="mt-1 text-[15px] text-white/80">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

export function StatsBand() {
  return (
    <section className="relative bg-brand-900 bg-cover bg-center py-[70px]" style={{ backgroundImage: `url("${images.pageHero}")` }}>
      <div className="absolute inset-0 bg-brand-900/85" />
      <Container className="relative"><StatsRow /></Container>
    </section>
  );
}

/**
 * Centred amenity-style card. `tone` gives the two accent cards from the
 * reference design: a soft gold one and a dark one.
 */
function FeatureCard({ icon, title, text, tone = "plain", index = 0 }: { icon: string; title: string; text: string; tone?: "plain" | "soft" | "dark"; index?: number }) {
  const tones = {
    plain: "bg-white border border-zinc-200",
    soft: "bg-accent-50 border border-accent-100",
    dark: "bg-brand-900 border border-brand-900 text-white",
  };
  return (
    <div data-reveal style={stagger(index % 3)} className={`group rounded-2xl px-8 py-10 text-center transition duration-300 hover:-translate-y-1.5 ${tones[tone]} ${shadow}`}>
      <Icon name={icon} className={`mx-auto h-10 w-10 transition duration-300 group-hover:scale-115 group-hover:-rotate-8 ${tone === "dark" ? "text-accent-500" : "text-tp-orange"}`} />
      <h3 className={`mt-5 text-[22px] font-bold ${tone === "dark" ? "text-white" : "text-brand-900"}`}>{title}</h3>
      <p className={`mt-3 leading-7 ${tone === "dark" ? "text-white/80" : ""}`}>{text}</p>
    </div>
  );
}

export function EstateFeatures() {
  return (
    <section className="bg-tp-light py-[100px]">
      <Container>
        <CenteredHeading
          title="Our Estate Features"
          text={<>Our estates offers premium world-class features typical of new modern settlements. We give real estate beyond the REGULAR…</>}
        />
        <div className="mx-auto mt-14 grid max-w-[1000px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {estateFeatures.map((f, i) => (
            <FeatureCard key={f.title} {...f} index={i} tone={i === 1 ? "soft" : i === estateFeatures.length - 1 ? "dark" : "plain"} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhyChoose() {
  return (
    <section className="pb-[100px]">
      <SplitHeading
        kicker="#What we stand for"
        title="Why Choose TrustPoint Realty"
        text="Choose TrustPoint Realty for a trusted partner who will guide you through the real estate process with professionalism, personalized attention, and a commitment to your success."
      />
      <Container className="grid gap-6 md:grid-cols-3">
        {whyChoose.map((w, i) => <FeatureCard key={w.title} {...w} index={i} tone={i === 1 ? "soft" : "plain"} />)}
      </Container>
    </section>
  );
}

/** Navy rounded call-to-action with the city skyline (homepage). */
export function CtaSkyline() {
  return (
    <section className="bg-white px-5 py-10">
      <div className="relative mx-auto max-w-[1326px] overflow-hidden rounded-[30px] bg-brand-900 px-6 py-[90px] sm:px-[100px]">
        <div data-reveal="rise" className="absolute inset-x-0 bottom-0 h-[30%]" style={{ ["--reveal-delay" as string]: "150ms" }}>
          <Skyline className="h-full w-full text-[#1c2640]" />
        </div>
        <div className="relative" data-reveal>
          <Kicker className="text-accent-500">#Your Real Estate TrustPoint</Kicker>
          <h2 className="mt-5 max-w-[900px] text-4xl leading-tight font-bold text-white lg:text-[56px]">
            Let us assist you at every stage of your real estate journey.
          </h2>
          <p className="mt-6 text-[16px] text-white/85">Ready to embark on your real estate journey? Reach out to us for personalized assistance.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={contact.whatsappBooking}><CalendarCheck className="h-5 w-5" aria-hidden /> Book Site Tour</Button>
            <Button href="/contact-us" variant="outline" dark>Get in touch</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Full-width call-to-action over the city photo (services page). */
export function CtaImage() {
  return (
    <section className="relative bg-brand-900 bg-cover bg-center py-[100px]" style={{ backgroundImage: `url("${images.buildings}")` }}>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/80 to-brand-900/40" />
      <Container className="relative">
        <Kicker className="text-accent-500">#Your Real Estate TrustPoint</Kicker>
        <h2 className="mt-4 max-w-[900px] text-4xl leading-tight font-bold text-white lg:text-[56px]">
          Let us assist you at every stage of your real estate journey.
        </h2>
        <p className="mt-6 text-[16px] text-white/85">Ready to embark on your real estate journey? Reach out to us for personalized assistance.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button href="/contact-us">Get in touch</Button>
          <Button href={contact.whatsappBooking} variant="outline" dark>Book Site Tour</Button>
        </div>
      </Container>
    </section>
  );
}

function initials(name: string) {
  return name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/, "").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

export function Testimonials() {
  return (
    <section className="bg-white pb-[90px]">
      <SplitHeading
        kicker="#Testimonials on Trust and Experience"
        title="What People are Saying..."
        text="Real stories, real results. Hear from our satisfied clients who have experienced exceptional service and support from our agency."
      />
      <Container className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure key={t.name} data-reveal style={stagger(i, 130)} className={`group flex flex-col rounded-2xl border border-zinc-200 bg-white p-9 transition duration-300 hover:-translate-y-1.5 hover:border-accent-100 ${shadow}`}>
            <Quote className="h-9 w-9 text-zinc-300 transition duration-300 group-hover:-rotate-6 group-hover:text-accent-500" aria-hidden />
            <blockquote className="mt-6 flex-1 text-lg leading-8 text-brand-900">{t.quote}</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-900 font-heading text-sm font-bold text-accent-500" aria-hidden>
                {initials(t.name)}
              </span>
              <span>
                <span className="block font-heading text-[15px] font-bold text-brand-900">{t.name}</span>
                <span className="block text-[13px]">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </Container>
    </section>
  );
}

/** Centred FAQ list; the open item gets an orange outline. */
export function Faq() {
  return (
    <section className="bg-white py-[90px]">
      <Container>
        <CenteredHeading kicker="Learn More From" title="Frequently Asked Questions" text="This is where all the answers to your questions are." />
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} data-reveal style={stagger(i, 90)} className="group rounded-xl border border-zinc-300 bg-white transition-colors duration-300 open:border-tp-orange hover:border-zinc-400">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[17px] font-semibold text-brand-900 group-open:text-tp-orange">
                {f.q.replace(/^\d+\.\s*/, "")}
                <Plus className="h-5 w-5 shrink-0 transition duration-300 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="faq-answer px-6 pb-6 leading-7">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** "Request a Quote" in a navy rounded panel. */
export function QuoteSection() {
  return (
    <section className="bg-tp-light py-[90px]">
      <Container>
        <div className="grid overflow-hidden rounded-[28px] bg-brand-900 lg:grid-cols-[1fr_1.4fr]">
          <div className="relative hidden bg-cover bg-center lg:block" style={{ backgroundImage: `url("${images.quotePanel}")` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-10 text-white">
              <p className="font-heading text-2xl font-bold">Prefer to talk?</p>
              <p className="mt-2 text-white/80">Call {contact.phones.join(" or ")} or chat with us on WhatsApp.</p>
              <div className="mt-5"><Button href={contact.whatsappBooking} variant="outline" dark>Chat on WhatsApp</Button></div>
            </div>
          </div>
          <div className="px-6 py-14 sm:px-14">
            <QuoteForm wide />
          </div>
        </div>
      </Container>
    </section>
  );
}

/** FAQ then the quote panel (replaces the old side-by-side layout). */
export function QuoteAndFaq() {
  return (
    <>
      <Faq />
      <QuoteSection />
    </>
  );
}
