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
import type { Metadata } from "next";
import { APP_STORE_URL, PLAY_STORE_URL, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Structured data for search engines, on the homepage only. MobileApplication
// needs `offers` to validate; the app is free for verified physicians.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "DOQTO LLC",
      url: SITE_URL,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      sameAs: [
        "https://www.linkedin.com/company/doqto-ai/",
        "https://www.instagram.com/doqto.ai/",
        "https://www.facebook.com/profile.php?id=61596756242591",
      ],
    },
    {
      "@type": "WebSite",
      name: "Doqto",
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "MobileApplication",
      name: "Doqto",
      applicationCategory: "MedicalApplication",
      operatingSystem: "iOS, Android",
      description:
        "HIPAA-compliant messaging platform, encrypted in transit and at rest, with voice messaging and organization management. Built for healthcare teams.",
      installUrl: [APP_STORE_URL, PLAY_STORE_URL],
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <ParticleField />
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
