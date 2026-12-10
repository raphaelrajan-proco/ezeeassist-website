import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Breadcrumb } from "@/components/Breadcrumb";
import FinalCTA from "@/components/growth/FinalCTA";
import { Band, Eyebrow, JAKARTA, MONO, Reveal, SectionHead } from "@/components/platform/shared";
import type { Partner } from "@/lib/data/partners";

/**
 * One partner page. The structure is shared, but each partner carries its
 * own banner, accent, film and practice layout (flow, table, cards or
 * timeline), so no two pages read the same.
 */

function PartnerMark({ p, onDark }: { p: Partner; onDark: boolean }) {
  if (p.logo) {
    return (
      <span className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2">
        <Image src={p.logo.src} alt={p.logo.withName ? "" : p.name} width={p.logo.w} height={p.logo.h} />
        {p.logo.withName && (
          <span style={{ fontFamily: JAKARTA, fontWeight: 800, fontSize: 18, color: "#0A0A0A" }}>{p.name}</span>
        )}
      </span>
    );
  }
  /* TODO: replace with the partner's logo file once supplied. */
  return (
    <span
      className="inline-flex items-center rounded-xl px-3.5 py-2"
      style={{
        fontFamily: JAKARTA,
        fontWeight: 800,
        fontSize: 18,
        color: "#0A0A0A",
        backgroundColor: onDark ? "#FFFFFF" : "rgba(255,255,255,0.85)",
      }}
    >
      {p.name}
    </span>
  );
}

function Hero({ p }: { p: Partner }) {
  const light = p.bannerText === "light";
  const fg = light ? "#FFFFFF" : "#0A0A0A";
  const body = light ? "rgba(255,255,255,0.94)" : "#1F2937";
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: p.bannerBase }}>
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={p.banner} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ background: p.scrim }} />
      </div>
      <div className="ed-hero-pad relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16 pt-20 pb-16 md:pt-24 md:pb-20">
        <div className={light ? "[&_a]:!text-white/80 [&_span]:!text-white" : ""}>
          <Breadcrumb items={[{ name: "Partners", href: "/partners" }, { name: p.name, href: `/partners/${p.slug}` }]} />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Image src={light ? "/logo-white.svg" : "/logo-black.svg"} alt="EZee Assist" width={150} height={39} />
          <span aria-hidden="true" style={{ color: fg, opacity: 0.6, fontSize: 26 }}>+</span>
          <PartnerMark p={p} onDark={light} />
        </div>
        <p className="mt-8 uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.16em", fontWeight: 600, color: fg, opacity: 0.75 }}>
          {p.category}
        </p>
        <h1
          className="mt-3 max-w-4xl leading-[1.02] tracking-[-0.03em]"
          style={{ color: fg, fontFamily: JAKARTA, fontWeight: 700, fontSize: "clamp(2.25rem, 1rem + 4.2vw, 4.25rem)" }}
        >
          <span className="block">{p.headline[0]}</span>
          <span className="block">{p.headline[1]}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed" style={{ color: body }}>{p.sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/speak-to-an-expert" className={`ed-btn ${light ? "ed-btn-secondary-dark" : "ed-btn-primary"}`}>
            Speak to an expert
          </Link>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className={`ed-btn ${light ? "ed-btn-secondary-dark" : "ed-btn-secondary"}`}>
            Visit {p.name}
          </a>
        </div>
      </div>
    </section>
  );
}

function Film({ p }: { p: Partner }) {
  return (
    <section className="w-full" style={{ background: `linear-gradient(${p.bannerBase} 0, ${p.bannerBase} 90px, var(--ed-bg) 90px)` }}>
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="relative w-full overflow-hidden rounded-[20px] shadow-[0_30px_80px_rgba(4,32,54,0.28)]" style={{ aspectRatio: "16 / 9" }}>
          <iframe
            src={p.film}
            title={`${p.name} and EZee Assist, 18-second film`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
          />
        </div>
        <p className="ed-fg-muted mt-3 text-sm">{p.filmCaption}</p>
      </div>
    </section>
  );
}

function TwoColumns({ p }: { p: Partner }) {
  return (
    <Band>
      <div className="grid gap-px overflow-hidden rounded-[14px] md:grid-cols-2" style={{ backgroundColor: "var(--ed-border)", border: "1px solid var(--ed-border)" }}>
        <div className="ed-bg p-7 md:p-9">
          <Eyebrow>What {p.name} does</Eyebrow>
          <p className="ed-fg mt-4 text-lg leading-relaxed">{p.whatTheyDo}</p>
        </div>
        <div className="p-7 md:p-9" style={{ backgroundColor: "#0B1220" }}>
          <p className="uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.16em", fontWeight: 600, color: "#9FE0F8" }}>
            What changes with EZee Assist
          </p>
          <p className="mt-4 text-lg leading-relaxed" style={{ color: "rgba(238,242,248,0.92)" }}>{p.withEzee}</p>
        </div>
      </div>
    </Band>
  );
}

function Practice({ p }: { p: Partner }) {
  const { practice: pr, accent } = p;
  return (
    <Band alt>
      <SectionHead eyebrow={pr.eyebrow} accentEyebrow title={pr.title} />
      <div className="mt-10">
        {pr.layout === "flow" && (
          <div className="grid gap-6 md:grid-cols-3">
            {pr.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08}>
                <div className="flex h-full flex-col gap-3 pt-5" style={{ borderTop: `5px solid ${it.who === "EZee Assist" ? "#0077A8" : accent}` }}>
                  <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", fontWeight: 600 }} className="ed-fg-muted uppercase">
                    {String(i + 1).padStart(2, "0")} · {it.who}
                  </span>
                  <h3 className="ed-fg text-xl" style={{ fontFamily: JAKARTA, fontWeight: 700 }}>{it.title}</h3>
                  <p className="ed-fg-muted leading-relaxed">{it.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {pr.layout === "table" && pr.columns && (
          <div className="overflow-x-auto rounded-[14px]" style={{ border: "1px solid var(--ed-border)" }}>
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr style={{ backgroundColor: "var(--ed-card-alt)" }}>
                  {pr.columns.map((c) => (
                    <th key={c} className="ed-fg px-5 py-4 text-sm font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="ed-bg">
                {pr.items.map((it) => (
                  <tr key={it.title} style={{ borderTop: "1px solid var(--ed-border)" }}>
                    <td className="ed-fg px-5 py-4 align-top font-medium">{it.title}</td>
                    <td className="ed-fg-muted px-5 py-4 align-top">{it.body}</td>
                    <td className="px-5 py-4 align-top">
                      <span className="whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold" style={{ color: accent, backgroundColor: `${accent}1A` }}>
                        {it.who}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {pr.layout === "cards" && (
          <div className="grid gap-5 md:grid-cols-3">
            {pr.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08}>
                <div className="ed-bg flex h-full flex-col gap-3 rounded-[14px] p-6" style={{ border: "1px solid var(--ed-border)" }}>
                  <span aria-hidden="true" className="block h-1.5 w-10 rounded-full" style={{ backgroundColor: accent }} />
                  <h3 className="ed-fg text-xl" style={{ fontFamily: JAKARTA, fontWeight: 700 }}>{it.title}</h3>
                  <p className="ed-fg-muted leading-relaxed">{it.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {pr.layout === "timeline" && (
          <ol className="max-w-3xl">
            {pr.items.map((it, i) => {
              const ezee = it.who === "EZee Assist";
              const last = i === pr.items.length - 1;
              return (
                <li key={it.title} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full text-white font-bold" style={{ backgroundColor: ezee ? "#0077A8" : accent }}>
                      {i + 1}
                    </span>
                    {!last && <span aria-hidden="true" className="w-0.5 flex-1" style={{ backgroundColor: "var(--ed-border)", minHeight: 28 }} />}
                  </div>
                  <div className={`pt-1.5 ${last ? "" : "pb-7"}`}>
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <h3 className="ed-fg text-xl" style={{ fontFamily: JAKARTA, fontWeight: 700 }}>{it.title}</h3>
                      <span className="text-sm font-semibold" style={{ color: ezee ? "var(--ed-accent-text)" : accent }}>{it.who}</span>
                    </div>
                    <p className="ed-fg-muted mt-1 leading-relaxed">{it.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </Band>
  );
}

function Facts({ p }: { p: Partner }) {
  return (
    <Band>
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <dl className="grid flex-1 gap-6 sm:grid-cols-2">
          {p.facts.map((f) => (
            <div key={f.label} className="pt-4" style={{ borderTop: `2px solid ${p.accent}` }}>
              <dt><Eyebrow>{f.label}</Eyebrow></dt>
              <dd className="ed-fg mt-2 leading-relaxed">{f.body}</dd>
            </div>
          ))}
        </dl>
        <Link href="/partners" className="ed-fg inline-flex items-center gap-2 font-semibold md:pt-4">
          All partners <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </Band>
  );
}

export default function PartnerPage({ p }: { p: Partner }) {
  return (
    <>
      <Hero p={p} />
      <Film p={p} />
      <TwoColumns p={p} />
      <Practice p={p} />
      <Facts p={p} />
      <FinalCTA />
    </>
  );
}
