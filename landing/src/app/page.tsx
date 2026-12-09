import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Journey from "@/components/sections/Journey";
import { Download, HowItWorks, Testimonials } from "@/components/sections/Closing";
import Reveal from "@/components/ui/Reveal";
import { SITE_URL, SOCIAL_LINKS, STORE_LINKS } from "@/lib/constants";

// The homepage canonical is written out below rather than through
// metadata.alternates: Next.js trims it to https://www.doqto.ai, while every
// link to the homepage resolves to https://www.doqto.ai/, and crawlers count
// those as two pages. React hoists the <link> into <head>.
const CANONICAL = `${SITE_URL}/`;

// Structured data for search engines, on the homepage only.
//
// No MobileApplication node: Google only accepts one with a real
// aggregateRating or review, and an invented rating breaks its guidelines.
// Add it back, with offers and the store ratings, once the listings have
// enough reviews to show.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "DOQTO LLC",
      alternateName: "Doqto",
      url: CANONICAL,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      email: "support@doqto.ai",
      sameAs: [
        SOCIAL_LINKS.linkedin,
        SOCIAL_LINKS.instagram,
        SOCIAL_LINKS.facebook,
        STORE_LINKS.appStore,
        STORE_LINKS.googlePlay,
      ],
    },
    {
      "@type": "WebSite",
      name: "Doqto",
      url: CANONICAL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <link rel="canonical" href={CANONICAL} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main id="main">
        <Journey />
        <HowItWorks />
        <Testimonials />
        <Download />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
