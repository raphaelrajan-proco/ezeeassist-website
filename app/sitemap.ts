import type { MetadataRoute } from "next";
import { CAREERS_ENABLED } from "@/lib/flags";

const BASE_URL = "https://www.ezeeassist.com";

/* One date for every static page, bumped by hand.
   TODO: swap for real last-edited timestamps once Sanity is connected.

   **Do not replace this with `new Date()`.** It would evaluate at build
   time and tell crawlers that all 35 URLs changed on every deploy, which
   is worse than a slightly stale date: it makes the field meaningless and
   crawlers learn to ignore it. Bump it when a content pass lands. */
const NOW = new Date("2026-08-06");

type Route = {
  url: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified?: Date;
  /** Omitted from the generated sitemap when false. The entry stays in the
      list below so the URL, priority and frequency survive the page being
      switched off, the same way the nav keeps hidden links in place. */
  enabled?: boolean;
};

const routes: Route[] = [
  // ── Tier 1: Homepage ──────────────────────────────────────
  { url: "/",                                               priority: 1.0,  changeFrequency: "weekly"  },

  // ── Tier 2: Core product & high-intent pages ──────────────
  /* Only routes that actually render belong here. `/platform`,
     `/platform/ai-agent` and `/platform/insights` were listed while
     next.config.ts redirected all three away; those page files are now
     deleted outright and only the redirects remain, so old inbound links
     still land. `/solution/agents` was a second mount of the legacy
     workflows content that no longer exists. Every URL below is a real
     page; check next.config.ts before adding another. */
  { url: "/platform/answers",                               priority: 0.85, changeFrequency: "monthly" },
  { url: "/platform/reporting",                             priority: 0.85, changeFrequency: "monthly" },
  { url: "/platform/apps",                                  priority: 0.85, changeFrequency: "monthly" },
  { url: "/platform/workflows",                             priority: 0.85, changeFrequency: "monthly" },
  { url: "/platform/compliance",                            priority: 0.85, changeFrequency: "monthly" },
  { url: "/platform/ticketing",                             priority: 0.85, changeFrequency: "monthly" },
  { url: "/platform/control-center",                        priority: 0.85, changeFrequency: "monthly" },
  { url: "/platform/integrations",                          priority: 0.85, changeFrequency: "monthly" },

  { url: "/solution",                                       priority: 0.85, changeFrequency: "monthly" },

  // ── Tier 2: Industries and audiences ──────────────────────
  { url: "/industries",                                     priority: 0.9,  changeFrequency: "monthly" },
  { url: "/industries/franchising",                         priority: 0.9,  changeFrequency: "monthly" },
  { url: "/solutions/leadership",                           priority: 0.85, changeFrequency: "monthly" },
  /* Both /solutions pages are linked from the nav and the footer and are
     indexable; only leadership was listed. A page that is linked
     site-wide and missing from the sitemap is the easy one to miss,
     because nothing on the page itself looks wrong. */
  { url: "/solutions/coaches",                              priority: 0.85, changeFrequency: "monthly" },
  { url: "/industries/franchising/multi-unit-franchisees",  priority: 0.80, changeFrequency: "monthly" },
  { url: "/industries/multi-location",                      priority: 0.80, changeFrequency: "monthly" },
  { url: "/industries/universities",                        priority: 0.75, changeFrequency: "monthly" },

  // ── Tier 2: Case studies ──────────────────────────────────
  { url: "/case-studies",                                   priority: 0.85, changeFrequency: "monthly" },
  { url: "/case-studies/dki",                               priority: 0.80, changeFrequency: "monthly" },
  { url: "/case-studies/wsi",                               priority: 0.80, changeFrequency: "monthly" },
  { url: "/case-studies/dekalash",                          priority: 0.80, changeFrequency: "monthly" },
  { url: "/case-studies/divadance",                         priority: 0.80, changeFrequency: "monthly" },
  { url: "/partners",                                     priority: 0.75, changeFrequency: "monthly" },
  { url: "/partners/clienttether",                        priority: 0.70, changeFrequency: "monthly" },
  { url: "/partners/qvinci",                              priority: 0.70, changeFrequency: "monthly" },
  { url: "/partners/cozee",                               priority: 0.70, changeFrequency: "monthly" },
  { url: "/partners/bookkeeping-express",                 priority: 0.70, changeFrequency: "monthly" },

  // ── Tier 2: High-intent conversion pages ─────────────────
  { url: "/speak-to-an-expert",                             priority: 0.90, changeFrequency: "monthly" },
  { url: "/contact",                                        priority: 0.90, changeFrequency: "monthly" },
  { url: "/roi-calculator",                                 priority: 0.80, changeFrequency: "monthly" },
  { url: "/why-ezeeassist",                                 priority: 0.80, changeFrequency: "monthly" },

  // ── Tier 3: Blog ──────────────────────────────────────────
  { url: "/blog",                                           priority: 0.80, changeFrequency: "weekly"  },
  { url: "/blog/how-franchise-brands-cut-support-tickets-by-67-percent",      priority: 0.70, changeFrequency: "monthly" },
  { url: "/blog/why-generic-ai-fails-franchise-networks",                      priority: 0.70, changeFrequency: "monthly" },
  { url: "/blog/onboarding-new-franchisees-without-burning-out-your-team",    priority: 0.70, changeFrequency: "monthly" },

  // ── Tier 3: Company pages ─────────────────────────────────
  { url: "/about",                                          priority: 0.70, changeFrequency: "monthly" },
  { url: "/security",                                       priority: 0.75, changeFrequency: "monthly" },
  /* Listed only while the page is served. A URL in the sitemap that
     answers 404 is a contradiction crawlers have to resolve by crawling
     it, which slows the drop rather than speeding it. */
  { url: "/careers",                                        priority: 0.65, changeFrequency: "weekly", enabled: CAREERS_ENABLED },
  { url: "/changelog",                                      priority: 0.55, changeFrequency: "weekly"  },

  // ── Tier 4: Legal & utility pages ─────────────────────────
  { url: "/privacy",                                        priority: 0.30, changeFrequency: "yearly"  },
  { url: "/accessibility",                                  priority: 0.30, changeFrequency: "yearly"  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes
    .filter(({ enabled }) => enabled !== false)
    .map(({ url, priority, changeFrequency }) => ({
      url: `${BASE_URL}${url}`,
      lastModified: NOW,
      changeFrequency,
      priority,
    }));
}
