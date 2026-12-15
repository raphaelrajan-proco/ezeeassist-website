import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Breadcrumb } from "@/components/Breadcrumb";
import FinalCTA from "@/components/growth/FinalCTA";
import { Band, JAKARTA, MONO, Reveal, SectionHead } from "@/components/platform/shared";
import { PartnerMark } from "@/components/partners/PartnerPage";
import { PARTNERS } from "@/lib/data/partners";

/**
 * /partners. Lives under Resources for now. Written for a brand deciding
 * whether EZee Assist fits the stack it already runs, not for prospective
 * partners: no program language, only what each partnership changes.
 */

function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: "#0B2C48" }}>
      <div className="absolute inset-0" aria-hidden="true">
        <Image src="/hero-bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(4,32,54,0.34)" }} />
      </div>
      <div className="ed-hero-pad relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16 pt-20 pb-20 md:pt-24 md:pb-24">
        <div className="partner-crumbs partner-crumbs-light">
          <Breadcrumb items={[{ name: "Partners", href: "/partners" }]} />
        </div>
        <p className="mt-12 uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.16em", fontWeight: 600, color: "#9FE0F8" }}>
          Partners
        </p>
        <h1
          className="mt-4 max-w-4xl leading-[1.04] tracking-[-0.03em]"
          style={{ color: "#FFFFFF", fontFamily: JAKARTA, fontWeight: 700, fontSize: "clamp(2.25rem, 1rem + 4vw, 4rem)" }}
        >
          Built to work with the platforms your brand already runs.
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed" style={{ color: "rgba(245,237,224,0.92)" }}>
          EZee Assist partners with the platforms franchise brands rely on most. Your teams keep the tools they know.
          EZee Assist takes what&rsquo;s in them and turns it into follow-up, coaching and work that gets done at every
          location.
        </p>
      </div>
    </section>
  );
}

function PartnerGrid() {
  return (
    <Band>
      <SectionHead eyebrow="Our partners" accentEyebrow title="What each partnership changes for your brand" />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {PARTNERS.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <Link
              href={`/partners/${p.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[16px] transition-shadow hover:shadow-[0_18px_40px_rgba(11,18,32,0.12)]"
              style={{ border: "1px solid var(--ed-border)", backgroundColor: "var(--ed-card)" }}
            >
              <div className="relative h-28 w-full" style={{ backgroundColor: p.bannerBase }}>
                <Image src={p.banner} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-5 bottom-4 inline-flex">
                  <PartnerMark p={p} scale={0.72} />
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="ed-fg-muted uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", fontWeight: 600 }}>
                  {p.category}
                </span>
                <p className="ed-fg text-lg leading-relaxed">{p.cardLine}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 font-semibold" style={{ color: "var(--ed-accent-text)" }}>
                  See how it works <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <p className="ed-fg-muted mt-10 text-base">
        Running something else? EZee Assist connects to 250+ systems at the source.{" "}
        <Link href="/platform/integrations" className="font-semibold" style={{ color: "var(--ed-accent-text)" }}>
          See integrations
        </Link>
      </p>
    </Band>
  );
}

export default function PartnersIndex() {
  return (
    <>
      <Hero />
      <PartnerGrid />
      <FinalCTA />
    </>
  );
}
