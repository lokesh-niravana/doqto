"use client";

import { useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StoreButtons from "@/components/ui/StoreButtons";
import { STORE_LINKS } from "@/lib/constants";

// The link doctors share from "Invite a colleague" in the app. A phone goes
// straight to its own store and never sees the other platform's; anything
// else (a laptop, usually) gets both buttons.
export default function GetTheApp() {
  useEffect(() => {
    const ua = navigator.userAgent;
    // iPadOS reports itself as a Mac; the touch points give it away.
    const apple =
      /iphone|ipad|ipod/i.test(ua) ||
      (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
    if (/android/i.test(ua)) window.location.replace(STORE_LINKS.googlePlay);
    else if (apple) window.location.replace(STORE_LINKS.appStore);
  }, []);

  return (
    <>
      <Navbar />
      <main id="main" className="doc doc--center">
        <div className="doc__inner">
          <p className="label">
            <b>Invitation</b> &mdash; Get the app
          </p>
          <h1>
            Join your colleagues on <em>Doqto.</em>
          </h1>
          <p className="lede">
            Secure messaging for doctors. Sign up with your NPI and you&apos;ll
            be connected to the colleague who invited you.
          </p>
          <StoreButtons />
        </div>
      </main>
      <Footer />
    </>
  );
}
