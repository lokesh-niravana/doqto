"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Stripe sends people here after Checkout, and after the customer portal
// (?status=portal, where nothing may have been paid). The app can't be told directly,
// so this page bounces them back into it via doqto:///billing; the app
// re-checks billing status on resume, so this page never has to know
// whether the webhook has landed yet.
export default function BillingDone() {
  const [status, setStatus] = useState<string | null>(null);
  const cancelled = status === "cancel";
  const portal = status === "portal";

  useEffect(() => {
    const status = new URLSearchParams(window.location.search).get("status");
    setStatus(status);
    if (status !== "cancel") {
      window.location.href = "doqto:///billing";
    }
  }, []);

  return (
    <>
      <Navbar />
      <main id="main" className="doc doc--center">
        <div className="doc__inner">
          <h1>
            {cancelled
              ? "Checkout cancelled"
              : portal
                ? "You're all set"
                : "Payment received"}
          </h1>
          <p className="lede">
            {cancelled
              ? "Nothing was charged. You can subscribe any time from the app."
              : portal
                ? "Returning to Doqto… If it doesn't open automatically, tap the button below."
                : "Thank you. Your subscription is active. Open Doqto to continue — if it doesn't open automatically, tap the button below."}
          </p>
          <a
            href="doqto:///billing"
            className="btn"
          >
            Open Doqto
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
