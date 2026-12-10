import type { Metadata } from "next";
import { notFound } from "next/navigation";

import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import PartnerPage from "@/components/partners/PartnerPage";
import { PARTNERS, partnerBySlug } from "@/lib/data/partners";

export function generateStaticParams() {
  return PARTNERS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = partnerBySlug(slug);
  if (!p) return {};
  const title = `${p.name} + EZee Assist`;
  return {
    title,
    description: p.sub,
    alternates: { canonical: `/partners/${p.slug}` },
    openGraph: { type: "website", siteName: "EZee Assist", title, description: p.sub, images: [{ url: "/og-image.png", alt: title }] },
    twitter: { title, description: p.sub, images: [{ url: "/og-image.png", alt: title }] },
  };
}

export default async function PartnerRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = partnerBySlug(slug);
  if (!p) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${p.name} + EZee Assist`,
    description: p.sub,
    isPartOf: { "@type": "WebSite", name: "EZee Assist", url: "https://www.ezeeassist.com" },
  };
  return (
    <div className="theme-editorial">
      <JsonLd data={schema} />
      <AnnouncementBar />
      <Navbar />
      <main className="flex flex-1 flex-col">
        <PartnerPage p={p} />
      </main>
      <Footer />
    </div>
  );
}
