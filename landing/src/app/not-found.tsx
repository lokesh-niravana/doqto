import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Page not found | Doqto",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="doc doc--center">
        <div className="doc__inner">
          <p className="label">
            <b>404</b> &mdash; Undelivered
          </p>
          <h1>
            This message never <em>arrived.</em>
          </h1>
          <p className="lede">
            There is nothing at this address. The link may be old, or it may
            have been typed by hand at the end of a long shift.
          </p>
          <div className="stores">
            <Link href="/" className="btn">
              Back to the start
            </Link>
            <Link href="/support" className="btn btn--quiet">
              Contact support
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
