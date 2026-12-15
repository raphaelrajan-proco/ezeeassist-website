import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PartnerPage from "@/components/partners/PartnerPage";
import { PARTNERS, partnerBySlug } from "@/lib/data/partners";

const SITE = "https://www.ezeeassist.com";

export function generateStaticParams() {
  return PARTNERS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = partnerBySlug(slug);
  if (!p) return {};
  const title = p.metaTitle;
  const description = p.metaDescription;
  return {
    title,
    description,
    alternates: { canonical: `/partners/${p.slug}` },
    openGraph: { type: "website", siteName: "EZee Assist", title, description, images: [{ url: "/og-image.png", alt: `${p.name} + EZee Assist` }] },
    twitter: { title, description, images: [{ url: "/og-image.png", alt: `${p.name} + EZee Assist` }] },
  };
}

export default async function PartnerRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = partnerBySlug(slug);
  if (!p) notFound();
  const url = `${SITE}/partners/${p.slug}`;
  /* The breadcrumb list is emitted by the Breadcrumb component. */
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: p.metaTitle,
        description: p.metaDescription,
        dateModified: "2026-12-15",
        isPartOf: { "@type": "WebSite", name: "EZee Assist", url: SITE },
        about: { "@type": "Organization", name: p.name, url: p.url },
        mentions: [{ "@type": "SoftwareApplication", name: "EZee Assist", applicationCategory: "BusinessApplication", url: SITE }],
      },
      {
        "@type": "FAQPage",
        mainEntity: p.faq.items.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      },
    ],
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
