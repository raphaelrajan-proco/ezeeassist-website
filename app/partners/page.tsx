import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PartnersIndex from "@/components/partners/PartnersIndex";

const TITLE = "Partners";
const DESCRIPTION =
  "EZee Assist works with the platforms franchise brands already run, including ClientTether, Qvinci, Cozee and BookKeeping Express.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/partners" },
  openGraph: {
    type: "website",
    siteName: "EZee Assist",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", alt: "EZee Assist — Partners" }],
  },
  twitter: {
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og-image.png", alt: "EZee Assist — Partners" }],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@type": "WebSite", name: "EZee Assist", url: "https://www.ezeeassist.com" },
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
