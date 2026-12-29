import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CareersContent from "./CareersContent";
import { CAREERS_ENABLED } from "@/lib/flags";

/* Metadata is generated rather than exported as a constant so it can be
   withheld when the page is off. A static export would still resolve for
   this segment, and the 404 response would carry
   `<link rel="canonical" href=".../careers">` and a "Careers" title: a
   page telling crawlers it does not exist while also naming itself as the
   canonical URL. Returning nothing lets the root layout's metadata stand,
   which is what a 404 should look like. */
export function generateMetadata() {
  if (!CAREERS_ENABLED) return {};
  return {
    title: "Careers",
    description:
      "Join our team at EZee Assist. We're hiring talented engineers to help build the future of franchise support.",
    alternates: { canonical: "/careers" },
  };
}

export default function CareersPage() {
  /* `notFound()` throws, so nothing below runs. It renders app/not-found.tsx
     with a 404 status and injects `<meta name="robots" content="noindex">`.
     The content import above stays exactly as it was: the page and its job
     listings are still in the repo, just unreachable. */
  if (!CAREERS_ENABLED) notFound();

  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">
        <CareersContent />
      </main>
      <Footer />
    </>
  );
}
