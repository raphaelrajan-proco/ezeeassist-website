/**
 * Partner pages: /partners and /partners/[slug].
 *
 * Written for a franchise brand evaluating EZee Assist, not for a prospective
 * partner. Each page says what the partner's platform does, what EZee Assist
 * adds, one worked example, what the brand gets, and three common questions.
 *
 * Each page's first common question describes the integration (native MCP).
 * Get each partner's sign-off on their page.
 *
 * Partner logos are used exactly as supplied. Never recolour or redraw a
 * partner's mark. They sit on a white tile because some files have an opaque
 * background and none were drawn for a coloured banner.
 *
 * Films are self-contained HTML in public/partners/films, embedded by iframe.
 * Crawlers do not read them, so filmCaption describes what each one shows.
 */

export type PracticeLayout = "flow" | "table" | "cards" | "timeline";

export interface Partner {
  slug: string;
  name: string;
  category: string;
  url: string;
  /** One line on the index card, ending on the outcome for the brand. */
  cardLine: string;
  banner: string;
  /** Text on the banner: light banners take dark text. */
  bannerText: "light" | "dark";
  /** Solid colour behind the banner while the image loads. */
  bannerBase: string;
  scrim: string;
  /** Accent for rules and markers on this partner's page. */
  accent: string;
  /** Displayed size inside the white tile, chosen so each mark reads at a similar size to the EZee Assist logo. */
  logo: { src: string; w: number; h: number };
  film: string;
  filmSeconds: number;
  filmCaption: string;
  /** Browser title and share title. The root layout appends "| EZee Assist". */
  metaTitle: string;
  metaDescription: string;
  headline: [string, string];
  /** Set when the second headline line names EZee Assist against the partner:
   *  that line takes the on-banner accent so the two read as two parties. */
  twoToneHeadline?: boolean;
  sub: string;
  whatTheyDo: string;
  withEzee: string;
  practice: {
    eyebrow: string;
    title: string;
    layout: PracticeLayout;
    /** flow / cards / timeline use title + body (+ who or label); table uses columns. */
    items: { title: string; body: string; who?: string; label?: string }[];
    columns?: [string, string, string];
  };
  outcomes: { title: string; items: { title: string; body: string }[] };
  faq: { title: string; items: { q: string; a: string }[] };
}

export const PARTNERS: Partner[] = [
  {
    "slug": "clienttether",
    "name": "ClientTether",
    "category": "Franchise CRM and sales automation",
    "url": "https://clienttether.com",
    "cardLine": "ClientTether answers every lead fast. EZee Assist follows up the deals that go quiet, so fewer estimates are lost.",
    "banner": "/hero/hero-bg-ember.jpg",
    "bannerText": "light",
    "bannerBase": "#9E4A4A",
    "scrim": "linear-gradient(90deg, rgba(60,12,12,0.55) 0%, rgba(60,12,12,0.12) 75%)",
    "accent": "#C0322F",
    "logo": {
      "src": "/logos/partners/clienttether.png",
      "w": 144,
      "h": 30
    },
    "film": "/partners/films/clienttether.html",
    "filmSeconds": 18,
    "filmCaption": "This illustrative example shows a new lead getting an automated reply from ClientTether in 24 seconds. Later an estimate sits for five days with no reply. EZee Assist flags it, the follow-up is sent and logged back to ClientTether, and the coach sees which locations have deals going quiet.",
    "metaTitle": "ClientTether + EZee Assist for franchise sales follow-up",
    "metaDescription": "EZee Assist works with ClientTether, the franchise CRM. ClientTether responds to every lead fast. EZee Assist follows up the deals that go quiet and shows coaches which locations need help closing.",
    "headline": [
      "Every lead,",
      "followed through."
    ],
    "sub": "EZee Assist works with ClientTether, the franchise CRM. ClientTether gets every lead a fast response. EZee Assist keeps the deal moving after that, and tells the owner and coach which ones need them.",
    "whatTheyDo": "ClientTether is the CRM many franchise brands run franchise development and local sales on. It responds to leads by call, text and email, and tracks each deal from quote to close.",
    "withEzee": "EZee Assist reads that pipeline across every location. Coaches see where follow-up stalls. Owners get the deals that need a decision, with the follow-up already drafted. It can wait for their approval or go out on its own, depending on the rules you set.",
    "practice": {
      "eyebrow": "In practice",
      "title": "Where it shows up",
      "layout": "flow",
      "items": [
        {
          "title": "A lead comes in",
          "body": "ClientTether responds by call, text and email while the lead is still on the site.",
          "who": "ClientTether"
        },
        {
          "title": "A deal goes quiet",
          "body": "An estimate sits for five days with no reply. The owner sees it in Teams or Slack with a follow-up drafted.",
          "who": "EZee Assist"
        },
        {
          "title": "The coach sees the pattern",
          "body": "Monday's digest ranks every location by response time, close rate and deals gone quiet.",
          "who": "EZee Assist"
        }
      ]
    },
    "outcomes": {
      "title": "More of the leads you paid for turn into revenue",
      "items": [
        {
          "title": "Fewer estimates lost to silence",
          "body": "A quote with no follow-up is a sale you already paid to generate. Each one gets a follow-up, on the rules you set."
        },
        {
          "title": "Less work for owners",
          "body": "The follow-up is already written. Owners approve it, or let it send on its own."
        },
        {
          "title": "Coaching aimed at the right locations",
          "body": "Coaches see which locations respond slowly or let deals go quiet, and start there."
        }
      ]
    },
    "faq": {
      "title": "ClientTether and EZee Assist, in short",
      "items": [
        {
          "q": "Does EZee Assist integrate with ClientTether?",
          "a": "Yes. EZee Assist and ClientTether connect through a native MCP integration. Leads, pipeline and activity move across both platforms, inside ClientTether and inside EZee Assist, to power answers, actions, workflows, reporting and more."
        },
        {
          "q": "Is this for franchise development or local sales?",
          "a": "The example here is local sales: leads, estimates and follow-up. You can build the same kind of workflow on a franchise development pipeline."
        },
        {
          "q": "Does a follow-up need approval before it sends?",
          "a": "That's your call. You set the rules for each workflow, so a follow-up can go out on its own or wait for an owner or coach to approve it. EZee Assist runs it the way you define it."
        }
      ]
    }
  },
  {
    "slug": "qvinci",
    "name": "Qvinci",
    "category": "Franchise financial performance",
    "url": "https://www.qvinci.com/franchising/",
    "cardLine": "Qvinci benchmarks every location's financials. EZee Assist turns the outliers into the next coaching call, so struggling locations get help sooner.",
    "banner": "/hero/hero-bg-indigo.jpg",
    "bannerText": "dark",
    "bannerBase": "#B4ACF0",
    "scrim": "linear-gradient(90deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 70%)",
    "accent": "#3A6AB3",
    "logo": {
      "src": "/logos/partners/qvinci.png",
      "w": 137,
      "h": 34
    },
    "film": "/partners/films/qvinci.html",
    "filmSeconds": 18,
    "filmCaption": "This illustrative example shows Qvinci ranking 40 locations on labor cost, with one above the benchmark for three months. EZee Assist builds a three-point coaching agenda, books the call on the coach's calendar and sends the owner a plain-language summary.",
    "metaTitle": "Qvinci + EZee Assist for franchise financial performance",
    "metaDescription": "EZee Assist works with Qvinci, the financial reporting platform for franchise brands. Qvinci shows which locations are off the benchmark. EZee Assist turns that into the next coaching call.",
    "headline": [
      "From the P&L to",
      "the coaching call."
    ],
    "sub": "EZee Assist works with Qvinci, the financial reporting platform for franchise brands. Qvinci shows which locations are off the benchmark. EZee Assist turns that into the agenda for the next coaching call and a scorecard the owner can read.",
    "whatTheyDo": "Qvinci collects every location's financials from QuickBooks, maps them to your chart of accounts, and benchmarks them across the system with dashboards and KPI scorecards.",
    "withEzee": "EZee Assist brings those numbers into the coaching rhythm. When a location falls behind the brand, the coach gets the call agenda and the owner gets the plan, each in the channel they already use.",
    "practice": {
      "eyebrow": "Numbers to next steps",
      "title": "What Qvinci shows. What EZee does about it.",
      "layout": "table",
      "columns": [
        "When Qvinci shows",
        "EZee Assist delivers",
        "Who acts"
      ],
      "items": [
        {
          "title": "A location ranks below the brand on labor",
          "body": "A call agenda for the coach, with the schedule pattern behind it",
          "who": "Coach"
        },
        {
          "title": "A location drops below break-even",
          "body": "An alert to the coach and a plain-language plan for the owner",
          "who": "Coach and owner"
        },
        {
          "title": "The monthly scorecard publishes",
          "body": "Each owner's numbers explained in their own channel",
          "who": "Owner"
        },
        {
          "title": "Quarter-end benchmarks land",
          "body": "A one-page brief on outliers and trends for leadership",
          "who": "HQ"
        }
      ]
    },
    "outcomes": {
      "title": "Struggling locations get help sooner",
      "items": [
        {
          "title": "Help when the number moves",
          "body": "A location that slips gets a coaching call booked then, not at the next quarterly review."
        },
        {
          "title": "Owners who understand their numbers",
          "body": "Each owner gets their scorecard explained in plain language, with what to do next."
        },
        {
          "title": "Healthier units, steadier royalties",
          "body": "Locations that recover their margin stay open and keep growing, which is what royalties depend on."
        }
      ]
    },
    "faq": {
      "title": "Qvinci and EZee Assist, in short",
      "items": [
        {
          "q": "Does EZee Assist integrate with Qvinci?",
          "a": "Yes. EZee Assist and Qvinci connect through a native MCP integration. Financials, benchmarks and scorecards move across both platforms, inside Qvinci and inside EZee Assist, to power answers, actions, workflows, reporting and more."
        },
        {
          "q": "Do we need to change our accounting setup?",
          "a": "No. Your locations keep their books where they are and Qvinci keeps consolidating them. EZee Assist works from what Qvinci already shows."
        },
        {
          "q": "Who sees which numbers?",
          "a": "You decide. EZee Assist follows the roles and rules you set, including the ones already in place in your other systems, so coaches, owners and leadership each see what you intend."
        }
      ]
    }
  },
  {
    "slug": "cozee",
    "name": "Cozee",
    "category": "Internal comms and operations",
    "url": "https://cozeeai.com",
    "cardLine": "Your team decides in Cozee. EZee Assist carries it out in the systems your locations run, so rollouts finish on time.",
    "banner": "/hero/hero-bg-teal.jpg",
    "bannerText": "light",
    "bannerBase": "#2E8F90",
    "scrim": "linear-gradient(90deg, rgba(8,48,52,0.55) 0%, rgba(8,48,52,0.12) 75%)",
    "accent": "#306C76",
    "logo": {
      "src": "/logos/partners/cozee.svg",
      "w": 162,
      "h": 22
    },
    "film": "/partners/films/cozee.html",
    "filmSeconds": 31,
    "filmCaption": "This illustrative example shows an ops meeting in Cozee ending with one action item: launch the spring promo at 12 locations. EZee Assist checks the marketing platform, asks four owners for budget approval, sends reminders and posts the status back to the Cozee project.",
    "metaTitle": "Cozee + EZee Assist for franchise brands",
    "metaDescription": "EZee Assist works with Cozee, the internal workspace for franchise brands. What your team decides in Cozee is combined with context from the rest of your stack and gets done at every location.",
    "headline": [
      "Your team's work in Cozee.",
      "Acted on with full context by EZee Assist."
    ],
    "twoToneHeadline": true,
    "sub": "EZee Assist works with Cozee, where a franchise brand's team talks, meets and plans. EZee Assist brings that together with the context from the rest of your stack and gets the work done at every location, with the status back in Cozee.",
    "whatTheyDo": "Cozee is home for a franchise brand's internal work: chats, meetings and transcripts, projects and tasks, and the knowledge base.",
    "withEzee": "EZee Assist combines what's in Cozee with the context it holds across your other systems: playbooks, CRM, POS and financials. A meeting action item gets carried out where it belongs, with approvals where HQ wants them, and the status is posted back where the team works.",
    "practice": {
      "eyebrow": "One example",
      "title": "A spring promo, from the meeting to 12 locations",
      "layout": "cards",
      "items": [
        {
          "label": "01 · Cozee",
          "title": "The decision",
          "body": "An ops meeting in Cozee ends with one action item: launch the spring promo at 12 locations by March 3."
        },
        {
          "label": "02 · EZee Assist",
          "title": "The work",
          "body": "EZee Assist checks each location in the marketing platform, asks the four owners who haven't approved budget, and sends reminders."
        },
        {
          "label": "03 · Back in Cozee",
          "title": "The answer",
          "body": "Anyone on the team can ask where the rollout stands. The answer is in the Cozee project: live at 8 of 12, four waiting on budget."
        }
      ]
    },
    "outcomes": {
      "title": "Rollouts that finish, at every location",
      "items": [
        {
          "title": "Promotions launch on time",
          "body": "A campaign that's live at every location on day one earns for the whole window, not part of it."
        },
        {
          "title": "Nothing dropped after the meeting",
          "body": "Every action item has an owner, a status and a follow-up, without someone chasing it."
        },
        {
          "title": "Coaches get their time back",
          "body": "The hours spent checking who has done what go back to working with owners on growth."
        }
      ]
    },
    "faq": {
      "title": "Cozee and EZee Assist, in short",
      "items": [
        {
          "q": "Does EZee Assist integrate with Cozee?",
          "a": "Yes. EZee Assist and Cozee connect through a native MCP integration. Context, work and actions move across both platforms, inside Cozee and inside EZee Assist, to power answers, actions, workflows, reporting and more."
        },
        {
          "q": "Do we need to replace anything?",
          "a": "No. Your team keeps working in Cozee and your locations keep the systems they already run. EZee Assist works across them."
        },
        {
          "q": "Who decides what runs on its own?",
          "a": "You do. For each workflow you set what runs automatically, what waits for a person to approve, and who sees what. EZee Assist is the control center that runs it the way you define it."
        }
      ]
    }
  },
  {
    "slug": "bookkeeping-express",
    "name": "BookKeeping Express",
    "category": "Bookkeeping and financial reporting",
    "url": "https://www.bookkeepingexpress.com",
    "cardLine": "BookKeeping Express closes the books and explains them in FinalyzeIQ. EZee Assist makes sure each month ends with a decision.",
    "banner": "/hero/hero-bg-forest.jpg",
    "bannerText": "dark",
    "bannerBase": "#8FC59F",
    "scrim": "linear-gradient(90deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)",
    "accent": "#4E8A2A",
    "logo": {
      "src": "/logos/partners/bookkeeping-express.png",
      "w": 157,
      "h": 24
    },
    "film": "/partners/films/bookkeeping-express.html",
    "filmSeconds": 18,
    "filmCaption": "This illustrative example shows the March books closing and FinalyzeIQ flagging supplies expense up for a second month. EZee Assist asks the owner one question, routes the reply to the BKE accountant and gives the coach a summary before the next call.",
    "metaTitle": "BookKeeping Express + EZee Assist for franchise owners' books",
    "metaDescription": "EZee Assist works with BookKeeping Express (BKE), which closes the books for franchise owners every month and explains them in FinalyzeIQ. EZee Assist makes sure the owner and coach act on it.",
    "headline": [
      "Clean books,",
      "acted on every month."
    ],
    "sub": "EZee Assist works with BookKeeping Express (BKE), which closes the books for franchise owners every month and explains them in FinalyzeIQ. EZee Assist makes sure the owner and the coach act on what the month showed.",
    "whatTheyDo": "BookKeeping Express closes the books for franchise owners every month, reviewed by a senior accountant, and explains them in FinalyzeIQ: what's driving profit, where cash is going, and how the business compares.",
    "withEzee": "EZee Assist makes sure the month ends with a decision. When margin slips or cash and profit don't line up, the owner gets one clear question and the coach gets the summary before their next call.",
    "practice": {
      "eyebrow": "The month, together",
      "title": "From closed books to the next decision",
      "layout": "timeline",
      "items": [
        {
          "title": "Close and explain",
          "body": "Books are reconciled, reviewed by a senior accountant, and explained in FinalyzeIQ: what drove profit, where cash went, and how the location compares.",
          "who": "BookKeeping Express"
        },
        {
          "title": "Ask",
          "body": "The owner gets the one question that matters this month, in the channel they already use. If the answer needs a second look, it goes to their BKE accountant.",
          "who": "EZee Assist"
        },
        {
          "title": "Coach",
          "body": "The coach has the summary before the next call.",
          "who": "EZee Assist"
        }
      ]
    },
    "outcomes": {
      "title": "Every month ends with a decision",
      "items": [
        {
          "title": "Problems caught the month they start",
          "body": "A margin slip or a rising cost gets raised while it's still cheap to fix."
        },
        {
          "title": "Owners act on their numbers",
          "body": "One clear question gets an answer. A full report often doesn't get opened."
        },
        {
          "title": "Coaches walk in prepared",
          "body": "The call starts with what changed and what the owner said about it."
        }
      ]
    },
    "faq": {
      "title": "BookKeeping Express and EZee Assist, in short",
      "items": [
        {
          "q": "Does EZee Assist integrate with BookKeeping Express?",
          "a": "Yes. EZee Assist and BookKeeping Express connect through a native MCP integration. Monthly closes and FinalyzeIQ insights move across both platforms, inside BookKeeping Express and inside EZee Assist, to power answers, actions, workflows, reporting and more."
        },
        {
          "q": "What does the brand see?",
          "a": "That's set by you and your owners. EZee Assist follows the sharing rules and permissions you define, so each owner's numbers go only where it's been agreed they go."
        },
        {
          "q": "Do owners need to learn a new tool?",
          "a": "No. Questions arrive in the channel you choose, such as text, Teams or Slack, and owners reply there."
        }
      ]
    }
  }
];

export const partnerBySlug = (slug: string) => PARTNERS.find((p) => p.slug === slug);
