import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PartnersIndex from "@/components/partners/PartnersIndex";
import { PARTNERS } from "@/lib/data/partners";

const TITLE = "Partners: ClientTether, Qvinci, Cozee and BookKeeping Express";
const DESCRIPTION =
  "EZee Assist partners with the platforms franchise brands already run: ClientTether, Qvinci, Cozee and BookKeeping Express. Your teams keep their tools, and the work gets done at every location.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/partners" },
  openGraph: {
    type: "website",
    siteName: "EZee Assist",
    title: "EZee Assist partners for franchise brands",
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", alt: "EZee Assist partners" }],
  },
  twitter: {
    title: "EZee Assist partners for franchise brands",
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", alt: "EZee Assist partners" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.ezeeassist.com/partners",
  url: "https://www.ezeeassist.com/partners",
  name: TITLE,
  description: DESCRIPTION,
  dateModified: "2026-12-15",
  isPartOf: { "@type": "WebSite", name: "EZee Assist", url: "https://www.ezeeassist.com" },
  mentions: PARTNERS.map((p) => ({ "@type": "Organization", name: p.name, url: p.url })),
};

export default function PartnersPage() {
  return (
    <div className="theme-editorial">
      <JsonLd data={schema} />
      <AnnouncementBar />
      <Navbar />
      <main className="flex flex-1 flex-col">
        <PartnersIndex />
      </main>
      <Footer />
    </div>
  );
}
