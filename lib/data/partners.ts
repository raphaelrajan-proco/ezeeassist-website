/**
 * Partner pages: /partners and /partners/[slug].
 *
 * Written for a franchise brand evaluating EZee, not for a prospective
 * partner. Each page says what the partner's platform does, what changes
 * when a brand runs it with EZee, and only the partnership facts that are
 * true today. Anything marked CONFIRM needs sign-off before launch.
 *
 * Banners come from public/hero (one per partner, picked to sit near the
 * partner's own logo colour). ClientTether's red has no match in the
 * folder, so hero-bg-ember.jpg is a red pass of hero-bg-mauve.jpg.
 *
 * Partner logos: only Cozee's full mark and Qvinci's icon are committed.
 * ClientTether and BookKeeping Express render as text until their logo
 * files are supplied. Never recolour or redraw a partner's mark.
 */

export type PracticeLayout = "flow" | "table" | "cards" | "timeline";

export interface Partner {
  slug: string;
  name: string;
  category: string;
  url: string;
  /** One line on the index card, written for the brand. */
  cardLine: string;
  banner: string;
  /** Text on the banner: light banners take dark text. */
  bannerText: "light" | "dark";
  /** Solid colour behind the banner while the image loads. */
  bannerBase: string;
  scrim: string;
  /** Accent for rules and markers on this partner's page. */
  accent: string;
  logo: { src: string; w: number; h: number; withName?: boolean } | null;
  film: string;
  filmCaption: string;
  headline: [string, string];
  sub: string;
  whatTheyDo: string;
  withEzee: string;
  practice: {
    eyebrow: string;
    title: string;
    layout: PracticeLayout;
    /** flow / cards / timeline use title + body (+ who); table uses cols. */
    items: { title: string; body: string; who?: string }[];
    columns?: [string, string, string];
  };
  facts: { label: string; body: string }[];
}

export const PARTNERS: Partner[] = [
  {
    slug: "clienttether",
    name: "ClientTether",
    category: "Franchise CRM and sales automation",
    url: "https://clienttether.com",
    cardLine: "Leads get a fast response in ClientTether. EZee makes sure the deals that go quiet reach the owner and coach.",
    banner: "/hero/hero-bg-ember.jpg",
    bannerText: "light",
    bannerBase: "#9E4A4A",
    scrim: "linear-gradient(90deg, rgba(60,12,12,0.55) 0%, rgba(60,12,12,0.12) 75%)",
    accent: "#C0322F",
    logo: null,
    film: "/partners/films/clienttether.html",
    filmCaption: "A lead in ClientTether, a deal that stalls, and the follow-up EZee drafts for the owner. 18 seconds.",
    headline: ["Every lead,", "followed through."],
    sub: "ClientTether gets every lead a fast response. EZee Assist keeps the deal moving after that, and tells the owner and coach which ones need them.",
    whatTheyDo:
      "ClientTether is the CRM many franchise brands run franchise development and local sales on. It responds to leads by call, text and email, and tracks each deal from quote to close.",
    withEzee:
      "EZee Assist reads that pipeline across every location. Coaches see where follow-up stalls. Owners get the deals that need a decision, with the follow-up already drafted and waiting for their approval.",
    practice: {
      eyebrow: "In practice",
      title: "Where it shows up",
      layout: "flow",
      items: [
        { title: "A lead comes in", body: "ClientTether responds by call, text and email while the lead is still on the site.", who: "ClientTether" },
        { title: "A deal goes quiet", body: "An estimate sits for five days with no reply. The owner sees it in Teams or Slack with a follow-up drafted.", who: "EZee Assist" },
        { title: "The coach sees the pattern", body: "Monday's digest ranks every location by response time, close rate and deals gone quiet.", who: "EZee Assist" },
      ],
    },
    facts: [
      { label: "Partnership", body: "Announced October 2026." },
      { label: "In person", body: "Together at ClientTether's Service Franchise Summit." },
    ],
  },
  {
    slug: "qvinci",
    name: "Qvinci",
    category: "Franchise financial performance",
    url: "https://www.qvinci.com/franchising/",
    cardLine: "Qvinci benchmarks every location's financials. EZee turns the outliers into the next coaching call.",
    banner: "/hero/hero-bg-indigo.jpg",
    bannerText: "dark",
    bannerBase: "#B4ACF0",
    scrim: "linear-gradient(90deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 70%)",
    accent: "#3A6AB3",
    logo: { src: "/logos/integrations/accounting/qvinci.png", w: 28, h: 28, withName: true },
    film: "/partners/films/qvinci.html",
    filmCaption: "Forty locations benchmarked in Qvinci, one outlier, and the coaching agenda EZee builds from it. 18 seconds.",
    headline: ["From the P&L to", "the coaching call."],
    sub: "Qvinci shows which locations are off the benchmark. EZee Assist turns that into the agenda for the next coaching call and a scorecard the owner can read.",
    whatTheyDo:
      "Qvinci collects every location's financials, maps them to your chart of accounts, and benchmarks them across the system with dashboards and KPI scorecards.",
    withEzee:
      "EZee Assist brings those numbers into the coaching rhythm. When a location falls behind the brand, the coach gets the call agenda and the owner gets the plan, each in the channel they already use.",
    practice: {
      eyebrow: "Numbers to next steps",
      title: "What Qvinci shows. What EZee does about it.",
      layout: "table",
      columns: ["When Qvinci shows", "EZee Assist delivers", "Who acts"],
      items: [
        { title: "A location ranks below the brand on labor", body: "A call agenda for the coach, with the schedule pattern behind it", who: "Coach" },
        { title: "A location drops below break-even", body: "An alert to the coach and a plain-language plan for the owner", who: "Coach and owner" },
        { title: "The monthly scorecard publishes", body: "Each owner's numbers explained in their own channel", who: "Owner" },
        { title: "Quarter-end benchmarks land", body: "A one-page brief on outliers and trends for leadership", who: "HQ" },
      ],
    },
    facts: [
      { label: "Partnership", body: "Mutual referral partners since December 2026." },
      { label: "Next", body: "Integration in progress, proven first with a shared customer. CONFIRM wording." },
    ],
  },
  {
    slug: "cozee",
    name: "Cozee",
    category: "Internal comms and operations",
    url: "https://cozeeai.com",
    cardLine: "Decisions get made in Cozee. EZee carries them out in the systems your locations run.",
    banner: "/hero/hero-bg-teal.jpg",
    bannerText: "light",
    bannerBase: "#2E8F90",
    scrim: "linear-gradient(90deg, rgba(8,48,52,0.55) 0%, rgba(8,48,52,0.12) 75%)",
    accent: "#306C76",
    logo: { src: "/logos/partners/cozee.svg", w: 140, h: 19 },
    film: "/partners/films/cozee.html",
    filmCaption: "A decision captured in Cozee, carried out across the stack by EZee, with status posted back. 18 seconds.",
    headline: ["Decisions made in Cozee,", "carried out everywhere else."],
    sub: "Cozee is where a brand's chats, meetings and projects live. EZee Assist takes the decisions made there and carries them out in the systems your locations run.",
    whatTheyDo:
      "Cozee is home for a franchise brand's internal work: chats, meetings and transcripts, projects and tasks, and the knowledge base.",
    withEzee:
      "EZee Assist uses that context to act. A meeting action item becomes work done in your marketing, CRM or POS system, with the status posted back where the team works.",
    practice: {
      eyebrow: "In practice",
      title: "From the meeting to the location",
      layout: "cards",
      items: [
        { title: "Action items, completed", body: "What gets agreed in a Cozee meeting is carried out in the brand's systems, with approvals where HQ requires them." },
        { title: "Rollouts tracked to the location", body: "A rollout project in Cozee shows real progress from each location, and owners who are behind get a reminder." },
        { title: "Coaching with the full picture", body: "A coach's notes in Cozee sit next to the location's performance before every call." },
      ],
    },
    facts: [
      { label: "Status", body: "We're building the connection between Cozee and EZee Assist now." },
    ],
  },
  {
    slug: "bookkeeping-express",
    name: "BookKeeping Express",
    category: "Bookkeeping and financial reporting",
    url: "https://www.bookkeepingexpress.com",
    cardLine: "BKE closes the books and explains them in FinalyzeIQ. EZee makes sure each month ends with a decision.",
    banner: "/hero/hero-bg-forest.jpg",
    bannerText: "dark",
    bannerBase: "#8FC59F",
    scrim: "linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)",
    accent: "#4E8A2A",
    logo: null,
    film: "/partners/films/bookkeeping-express.html",
    filmCaption: "The November close, a FinalyzeIQ signal, and the question EZee puts to the owner. 18 seconds.",
    headline: ["Clean books,", "acted on every month."],
    sub: "FinalyzeIQ explains what changed in the month. EZee Assist puts the question that matters in front of the owner and coach, and BKE checks the numbers behind it.",
    whatTheyDo:
      "BookKeeping Express closes the books for franchise owners every month, reviewed by a senior accountant, and explains them in FinalyzeIQ: what's driving profit, where cash is going, and how the business compares.",
    withEzee:
      "EZee Assist makes sure the month ends with a decision. When margin slips or cash and profit don't line up, the owner gets one clear question, the coach gets the summary, and BKE verifies the numbers.",
    practice: {
      eyebrow: "The month, together",
      title: "From closed books to the next decision",
      layout: "timeline",
      items: [
        { title: "Close", body: "Books reconciled and reviewed by a senior accountant.", who: "BookKeeping Express" },
        { title: "Explain", body: "What drove profit, where cash went, and how the location compares.", who: "FinalyzeIQ" },
        { title: "Ask", body: "The owner gets the one question that matters, in their own channel.", who: "EZee Assist" },
        { title: "Verify", body: "BKE checks the numbers behind the answer.", who: "BookKeeping Express" },
        { title: "Coach", body: "The coach has the summary before the next call.", who: "EZee Assist" },
      ],
    },
    facts: [
      { label: "Integration", body: "Starting read-only on FinalyzeIQ." },
    ],
  },
];

export const partnerBySlug = (slug: string) => PARTNERS.find((p) => p.slug === slug);
