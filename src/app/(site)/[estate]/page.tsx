import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { estates } from "@/content/site";
import { FeatureStrip, IllustrativeTag } from "@/components/site/brand";
import { Container, GoldButton, Kicker, PageHero, QuoteSection } from "@/components/site/sections";

/* eslint-disable @next/next/no-img-element */

// Only the four estate pages exist at the site root; anything else is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return estates.map((e) => ({ estate: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[estate]">): Promise<Metadata> {
  const { estate: slug } = await params;
  const estate = estates.find((e) => e.slug === slug);
  return { title: estate?.name };
}

export default async function EstatePage({ params }: PageProps<"/[estate]">) {
  const { estate: slug } = await params;
  const estate = estates.find((e) => e.slug === slug);
  if (!estate) notFound();
  return (
    <>
      <PageHero title={estate.name} />
      <section className="pt-[100px]">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-[30px]">
          <div>
            <Kicker>Estate Package</Kicker>
            <h2 className="mt-3 text-4xl font-bold text-brand-900 lg:text-[44px]">{estate.name}</h2>
            <div className="mt-8 space-y-4 leading-7">{estate.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
            <div className="mt-10 rounded-2xl border border-zinc-200 bg-[#f2f5f7] p-5">
              <FeatureStrip compact />
            </div>
            <div className="mt-9 sm:pl-4">
              {estate.faqPdf ? <GoldButton href={estate.faqPdf} external>Check FAQ</GoldButton> : <GoldButton href="/contact-us">Check FAQ</GoldButton>}
            </div>
          </div>
          <div className="relative self-start overflow-hidden rounded-2xl shadow-[0_18px_50px_-24px_rgba(4,11,32,0.28)]">
            <img src={estate.image} alt="" className="aspect-[4/3] w-full bg-zinc-100 object-cover lg:aspect-square" />
            <IllustrativeTag />
          </div>
        </Container>
      </section>
      <div className="h-16" />
      <QuoteSection />
    </>
  );
}
