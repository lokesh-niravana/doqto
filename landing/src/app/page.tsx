import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import SecuritySection from "@/components/sections/SecuritySection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import AudienceSection from "@/components/sections/AudienceSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FinalCTASection from "@/components/sections/FinalCTASection";
import Footer from "@/components/layout/Footer";
import ParticleField from "@/components/effects/ParticleField";
import { APP_STORE_URL, PLAY_STORE_URL, SITE_URL } from "@/lib/site";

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
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      email: "support@doqto.ai",
      sameAs: [
        "https://www.linkedin.com/company/doqto-ai/",
        "https://www.instagram.com/doqto.ai/",
        "https://www.facebook.com/profile.php?id=61596756242591",
        APP_STORE_URL,
        PLAY_STORE_URL,
      ],
    },
    {
      "@type": "WebSite",
      name: "Doqto",
      url: `${SITE_URL}/`,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <ParticleField />
      <link rel="canonical" href={CANONICAL} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <SecuritySection />
        <HowItWorksSection />
        <AudienceSection />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
