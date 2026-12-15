import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { Breadcrumb } from "@/components/Breadcrumb";
import FinalCTA from "@/components/growth/FinalCTA";
import { Band, Eyebrow, JAKARTA, MONO, Reveal, SectionHead } from "@/components/platform/shared";
import type { Partner } from "@/lib/data/partners";

/**
 * One partner page. The structure is shared, but each partner carries its
 * own banner, accent, film and practice layout (flow, table, cards or
 * timeline), so no two pages read the same.
 *
 * The hero sits on a fixed-colour banner, so everything on it (breadcrumb,
 * logos, buttons) is set in fixed colours and must not follow the light or
 * dark theme. Everything below the hero uses the theme tokens.
 */

/** Partner mark on a white tile, sized to read at a similar size to the EZee Assist logo. */
export function PartnerMark({ p, scale = 1 }: { p: Partner; scale?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-xl"
      style={{ backgroundColor: "#FFFFFF", padding: `${Math.round(11 * scale)}px ${Math.round(16 * scale)}px` }}
    >
      <Image
        src={p.logo.src}
        alt={p.name}
        width={Math.round(p.logo.w * scale)}
        height={Math.round(p.logo.h * scale)}
        style={{ width: Math.round(p.logo.w * scale), height: "auto" }}
      />
    </span>
  );
}

function Hero({ p }: { p: Partner }) {
  const light = p.bannerText === "light";
  const fg = light ? "#FFFFFF" : "#0A0A0A";
  const body = light ? "rgba(255,255,255,0.94)" : "#1F2937";
  /* Fixed colours so the buttons read the same in light and dark mode. */
  const primaryBtn: CSSProperties = light
    ? { backgroundColor: "#FFFFFF", color: "#0A0A0A", border: "1px solid #FFFFFF" }
    : { backgroundColor: "#0A0A0A", color: "#FFFFFF", border: "1px solid #0A0A0A" };
  const secondaryBtn: CSSProperties = light
    ? { backgroundColor: "transparent", color: "#FFFFFF", border: "1px solid rgba(255,255,255,0.85)" }
    : { backgroundColor: "transparent", color: "#0A0A0A", border: "1px solid rgba(10,10,10,0.75)" };
  /* Two-tone headline: the partner's line stays in the banner foreground, the
     EZee Assist line takes the accent. #9FE0F8 is the only accent that holds
     on a photographic band (DESIGN.md §4.4); on a light banner it is #0077A8. */
  const line2 = p.twoToneHeadline ? (light ? "#9FE0F8" : "#0077A8") : fg;
  return (
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: p.bannerBase }}>
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={p.banner} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0" style={{ background: p.scrim }} />
      </div>
      <div className="ed-hero-pad relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16 pt-20 pb-16 md:pt-24 md:pb-20">
        <div className={`partner-crumbs ${light ? "partner-crumbs-light" : "partner-crumbs-dark"}`}>
          <Breadcrumb items={[{ name: "Partners", href: "/partners" }, { name: p.name, href: `/partners/${p.slug}` }]} />
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Image src={light ? "/logo-white.svg" : "/logo-black.svg"} alt="EZee Assist" width={170} height={44} />
          <span aria-hidden="true" style={{ color: fg, opacity: 0.7, fontSize: 28 }}>+</span>
          <PartnerMark p={p} />
        </div>
        <p className="mt-8 uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.16em", fontWeight: 600, color: fg, opacity: 0.8 }}>
          {p.category}
        </p>
        <h1
          className="mt-3 max-w-4xl leading-[1.02] tracking-[-0.03em]"
          style={{ color: fg, fontFamily: JAKARTA, fontWeight: 700, fontSize: "clamp(2.25rem, 1rem + 4.2vw, 4.25rem)", textWrap: "balance" }}
        >
          <span className="block">{p.headline[0]}</span>
          <span className="block" style={{ color: line2 }}>{p.headline[1]}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed" style={{ color: body }}>{p.sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/speak-to-an-expert" className="ed-btn" style={primaryBtn}>
            Speak to an expert
          </Link>
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="ed-btn" style={secondaryBtn}>
            Visit {p.name}
          </a>
        </div>
      </div>
    </section>
  );
}

function Film({ p }: { p: Partner }) {
  return (
    <section className="ed-bg w-full" style={{ paddingTop: 56 }}>
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="relative w-full overflow-hidden rounded-[20px] shadow-[0_30px_80px_rgba(4,32,54,0.28)]" style={{ aspectRatio: "16 / 9" }}>
          <iframe
            src={p.film}
            title={`${p.name} and EZee Assist, ${p.filmSeconds}-second film`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
          />
        </div>
        <p className="ed-fg-muted mt-5 leading-relaxed" style={{ fontSize: 17, maxWidth: "62rem" }}>{p.filmCaption}</p>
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

/**
 * Card label such as "02 · EZee Assist" or "03 · Back in Cozee". The number
 * stays muted; the brand name inside the label carries a hazy underline in
 * that brand's colour, EZee blue for EZee Assist and the partner accent for
 * the partner, so the hand-off between the two reads at a glance.
 */
function CardLabel({ label, partner, accent }: { label: string; partner: string; accent: string }) {
  const brand = /EZee Assist/i.test(label) ? "EZee Assist" : partner;
  const at = label.toLowerCase().indexOf(brand.toLowerCase());
  const mark = { "--mk": brand === "EZee Assist" ? "#00AEEF" : accent } as CSSProperties;
  return (
    <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", fontWeight: 600 }} className="ed-fg-muted uppercase">
      {at < 0 ? (
        label
      ) : (
        <>
          {label.slice(0, at)}
          <span className="partner-mark" style={mark}>{label.slice(at, at + brand.length)}</span>
          {label.slice(at + brand.length)}
        </>
      )}
    </span>
  );
}

function Practice({ p }: { p: Partner }) {
  const { practice: pr, accent } = p;
  /* --pa feeds .partner-accent-text, which lightens the accent in dark mode. */
  const accentVar = { "--pa": accent } as CSSProperties;
  return (
    <Band alt>
      <SectionHead eyebrow={pr.eyebrow} accentEyebrow title={pr.title} />
      <div className="mt-10" style={accentVar}>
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
                      <span className="partner-accent-text partner-accent-chip whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold">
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
                  {it.label ? (
                    <CardLabel label={it.label} partner={p.name} accent={accent} />
                  ) : (
                    <span aria-hidden="true" className="block h-1.5 w-10 rounded-full" style={{ backgroundColor: accent }} />
                  )}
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
                      <span
                        className={`text-sm font-semibold ${ezee ? "" : "partner-accent-text"}`}
                        style={ezee ? { color: "var(--ed-accent-text)" } : undefined}
                      >
                        {it.who}
                      </span>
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

function Outcomes({ p }: { p: Partner }) {
  return (
    <Band>
      <SectionHead eyebrow="What your brand gets" accentEyebrow title={p.outcomes.title} />
      <div className="mt-10" style={{ borderTop: `3px solid ${p.accent}` }}>
        {p.outcomes.items.map((it) => (
          <div key={it.title} className="partner-row">
            <h3 className="ed-fg text-xl" style={{ fontFamily: JAKARTA, fontWeight: 700 }}>{it.title}</h3>
            <p className="ed-fg-muted text-lg leading-relaxed">{it.body}</p>
          </div>
        ))}
      </div>
    </Band>
  );
}

function Questions({ p }: { p: Partner }) {
  return (
    <Band alt>
      <SectionHead eyebrow="Common questions" accentEyebrow title={p.faq.title} />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {p.faq.items.map((it) => (
          <div key={it.q} className="flex h-full flex-col gap-3 pt-5" style={{ borderTop: "1px solid var(--ed-border)" }}>
            <h3 className="ed-fg text-lg font-semibold">{it.q}</h3>
            <p className="ed-fg-muted leading-relaxed">{it.a}</p>
          </div>
        ))}
      </div>
      <p className="ed-fg-muted mt-10 text-sm">
        <Link href="/partners" className="font-semibold" style={{ color: "var(--ed-accent-text)" }}>All partners</Link>
        {" · "}
        <Link href="/platform/integrations" className="font-semibold" style={{ color: "var(--ed-accent-text)" }}>All integrations</Link>
        {" · Updated December 2026"}
      </p>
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
      <Outcomes p={p} />
      <Questions p={p} />
      <FinalCTA />
    </>
  );
}
