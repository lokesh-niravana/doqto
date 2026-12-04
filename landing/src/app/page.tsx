import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Journey from "@/components/sections/Journey";
import { Download, HowItWorks, Testimonials } from "@/components/sections/Closing";
import Reveal from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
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
